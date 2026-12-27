import { useCallback, useEffect, useState } from 'react';
import {
  SERVICE_ROUTES,
  getServiceIdFromRoute,
  getServiceRoute,
  type NavTarget,
  type RoutePath,
} from '../data/siteData';
import { applyRouteSeo } from '../utils/seo';
import { trackConsentAwarePageView } from '../utils/cookieConsent';

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/about',
  '/services',
  ...SERVICE_ROUTES,
  '/industries',
  '/work',
  '/book-a-call',
  '/privacy',
  '/terms',
  '/404',
];
const NAVBAR_OFFSET_PX = 96;

function isLegacyContactPath(pathname: string): boolean {
  return pathname.replace(/\/+$/, '') === '/contact';
}

function resolveLegacyServiceRedirect(pathname: string, search: string): RoutePath | null {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean !== '/services' || !search) return null;
  const params = new URLSearchParams(search);
  const serviceParam = params.get('service');
  if (!serviceParam) return null;
  const target = getServiceRoute(serviceParam);
  return target !== '/services' ? target : null;
}

function normalizeRoute(pathname: string, search = ''): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/contact') return '/book-a-call';
  const legacyService = resolveLegacyServiceRedirect(clean, search);
  if (legacyService) return legacyService;
  return VALID_ROUTES.includes(clean as RoutePath) ? (clean as RoutePath) : '/404';
}

function scrollToHashElement(hashId: string, smooth: boolean): void {
  const target = document.getElementById(hashId);
  if (!target) return;
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET_PX);
  window.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' });
}

export interface NavigateOptions {
  service?: string;
  industry?: string;
  hash?: string;
}

export interface RouterContextValue {
  route: RoutePath;
  attemptedPath: string;
  preselectedService: string;
  inquiryFocusNonce: number;
  preselectedIndustry: string;
  navigate: (to: NavTarget, options?: NavigateOptions) => void;
}

export function useRouter(): RouterContextValue {
  const [route, setRoute] = useState<RoutePath>(() =>
    normalizeRoute(window.location.pathname, window.location.search)
  );
  const [attemptedPath, setAttemptedPath] = useState<string>(() => window.location.pathname);
  const [preselectedService, setPreselectedService] = useState<string>(() => {
    const legacy = resolveLegacyServiceRedirect(window.location.pathname, window.location.search);
    if (legacy) return getServiceIdFromRoute(legacy) ?? '';
    return getServiceIdFromRoute(window.location.pathname) ?? '';
  });
  const [inquiryFocusNonce, setInquiryFocusNonce] = useState<number>(0);
  const [preselectedIndustry, setPreselectedIndustry] = useState<string>('');

  // Redirect legacy /contact and /services?service=<id> URLs cleanly in place
  useEffect(() => {
    const legacyServiceTarget = resolveLegacyServiceRedirect(
      window.location.pathname,
      window.location.search
    );
    if (isLegacyContactPath(window.location.pathname)) {
      window.history.replaceState({}, '', '/book-a-call');
    } else if (legacyServiceTarget) {
      window.history.replaceState({}, '', legacyServiceTarget);
    } else if (window.location.hash === '#quick-inquiry') {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.setTimeout(() => scrollToHashElement('quick-inquiry', !prefersReduced), 120);
    }
  }, []);

  // Keep selected service synced whenever navigating directly to a /services/<slug> URL
  useEffect(() => {
    const slug = getServiceIdFromRoute(route);
    if (slug) {
      setPreselectedService(slug);
    }
  }, [route]);

  useEffect(() => {
    applyRouteSeo(route);
    if (route !== '/404') {
      trackConsentAwarePageView(route, document.title);
    }
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      const legacyService = resolveLegacyServiceRedirect(
        window.location.pathname,
        window.location.search
      );
      if (legacyService) {
        window.history.replaceState({}, '', legacyService);
      }
      const nextRoute = normalizeRoute(window.location.pathname, window.location.search);
      setAttemptedPath(window.location.pathname);
      setRoute(nextRoute);
      const slug = getServiceIdFromRoute(nextRoute);
      if (slug) {
        setPreselectedService(slug);
      }
      const hashId = isLegacyContactPath(window.location.pathname)
        ? 'quick-inquiry'
        : window.location.hash.replace(/^#/, '');
      if (hashId) {
        window.setTimeout(() => scrollToHashElement(hashId, false), 80);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: NavTarget, options?: NavigateOptions) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (options?.service) {
      setPreselectedService(options.service);
    }
    if (options?.industry) {
      setPreselectedIndustry(options.industry);
    }

    // Smooth-scroll to the inline 3-step WhatsApp quiz on the visitor's current page
    if (to === '#quick-inquiry') {
      if (options?.service) {
        setInquiryFocusNonce((n) => n + 1);
      }
      const currentClean = normalizeRoute(window.location.pathname, window.location.search);
      if (currentClean === '/404') {
        window.history.pushState({}, '', '/#quick-inquiry');
        setAttemptedPath('/');
        setRoute('/');
        window.setTimeout(() => scrollToHashElement('quick-inquiry', !prefersReduced), 140);
        return;
      }
      scrollToHashElement('quick-inquiry', !prefersReduced);
      return;
    }

    // Automatically resolve /services + { service } to its canonical /services/<slug> route
    let resolvedTarget: RoutePath = to;
    if (to === '/services' && options?.service) {
      const slugRoute = getServiceRoute(options.service);
      if (slugRoute !== '/services') {
        resolvedTarget = slugRoute;
      }
    }

    const cleanHash = options?.hash?.replace(/^#/, '');
    const targetPath = cleanHash ? `${resolvedTarget}#${cleanHash}` : resolvedTarget;
    const isSameRoute = window.location.pathname === resolvedTarget;

    if (!isSameRoute || window.location.hash !== (cleanHash ? `#${cleanHash}` : '')) {
      window.history.pushState({}, '', targetPath);
    }

    setAttemptedPath(resolvedTarget);
    setRoute(resolvedTarget);

    if (cleanHash) {
      window.setTimeout(
        () => scrollToHashElement(cleanHash, !prefersReduced),
        isSameRoute ? 20 : 120
      );
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return {
    route,
    attemptedPath,
    preselectedService,
    inquiryFocusNonce,
    preselectedIndustry,
    navigate,
  };
}
