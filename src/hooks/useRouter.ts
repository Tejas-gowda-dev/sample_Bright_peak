import { useCallback, useEffect, useState } from 'react';
import type { NavTarget, RoutePath } from '../data/siteData';
import { applyRouteSeo } from '../utils/seo';
import { trackConsentAwarePageView } from '../utils/cookieConsent';

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/about',
  '/services',
  '/industries',
  '/insights',
  '/work',
  '/privacy',
  '/404',
];
const NAVBAR_OFFSET_PX = 96;

function isLegacyContactPath(pathname: string): boolean {
  return pathname.replace(/\/+$/, '') === '/contact';
}

function normalizeRoute(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/contact') return '/';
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
  const [route, setRoute] = useState<RoutePath>(() => normalizeRoute(window.location.pathname));
  const [attemptedPath, setAttemptedPath] = useState<string>(() => window.location.pathname);
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [inquiryFocusNonce, setInquiryFocusNonce] = useState<number>(0);
  const [preselectedIndustry, setPreselectedIndustry] = useState<string>('');

  // Redirect any legacy /contact URL visit cleanly to homepage scrolled to #quick-inquiry
  useEffect(() => {
    if (isLegacyContactPath(window.location.pathname)) {
      window.history.replaceState({}, '', '/#quick-inquiry');
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.setTimeout(() => scrollToHashElement('quick-inquiry', !prefersReduced), 120);
    } else if (window.location.hash === '#quick-inquiry') {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.setTimeout(() => scrollToHashElement('quick-inquiry', !prefersReduced), 120);
    }
  }, []);

  useEffect(() => {
    applyRouteSeo(route);
    if (route !== '/404') {
      trackConsentAwarePageView(route, document.title);
    }
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setAttemptedPath(window.location.pathname);
      setRoute(normalizeRoute(window.location.pathname));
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
      const currentClean = normalizeRoute(window.location.pathname);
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

    const cleanHash = options?.hash?.replace(/^#/, '');
    const targetPath = cleanHash ? `${to}#${cleanHash}` : to;
    const isSameRoute = window.location.pathname === to;

    if (!isSameRoute || window.location.hash !== (cleanHash ? `#${cleanHash}` : '')) {
      window.history.pushState({}, '', targetPath);
    }

    setAttemptedPath(to);
    setRoute(to);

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
