export interface CookiePreferences {
  version: number;
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

const CONSENT_STORAGE_KEY = 'brightpeak_cookie_consent_v1';
const CONSENT_COOKIE_NAME = 'brightpeak_consent';
const CONSENT_VERSION = 1;
const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 days

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    };
    _fbq?: Window['fbq'];
  }
}

export function readStoredConsent(): CookiePreferences | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    if (
      parsed.version !== CONSENT_VERSION ||
      typeof parsed.analytics !== 'boolean' ||
      typeof parsed.marketing !== 'boolean'
    ) {
      return null;
    }
    return {
      version: CONSENT_VERSION,
      essential: true,
      analytics: parsed.analytics,
      marketing: parsed.marketing,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

function writeConsentCookie(prefs: CookiePreferences): void {
  if (typeof document === 'undefined') return;
  const payload = encodeURIComponent(
    JSON.stringify({
      v: prefs.version,
      e: 1,
      a: prefs.analytics ? 1 : 0,
      m: prefs.marketing ? 1 : 0,
    })
  );
  const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${CONSENT_COOKIE_NAME}=${payload}; Path=/; Max-Age=${CONSENT_MAX_AGE_SECONDS}; SameSite=Lax${secureFlag}`;
}

function expireCookieByPrefix(prefixes: string[]): void {
  if (typeof document === 'undefined') return;
  const existing = document.cookie ? document.cookie.split(';') : [];
  const hostname = window.location.hostname;
  const domains = [hostname, `.${hostname}`];

  for (const entry of existing) {
    const eqIdx = entry.indexOf('=');
    const name = (eqIdx > -1 ? entry.slice(0, eqIdx) : entry).trim();
    if (!name) continue;
    if (prefixes.some((prefix) => name === prefix || name.startsWith(prefix))) {
      document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
      for (const domain of domains) {
        document.cookie = `${name}=; Path=/; Domain=${domain}; Max-Age=0; SameSite=Lax`;
      }
    }
  }
}

function ensureGtagStub(): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }
}

function loadGoogleAnalytics(measurementId: string): void {
  if (typeof document === 'undefined' || !measurementId) return;
  const scriptId = 'brightpeak-ga4-script';
  if (document.getElementById(scriptId)) return;

  ensureGtagStub();
  const script = document.createElement('script');
  script.id = scriptId;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);

  window.gtag?.('js', new Date());
  window.gtag?.('config', measurementId, {
    anonymize_ip: true,
    send_page_view: true,
  });
}

function loadMetaPixel(pixelId: string): void {
  if (typeof window === 'undefined' || typeof document === 'undefined' || !pixelId) return;
  const scriptId = 'brightpeak-meta-pixel';

  if (window.fbq) {
    window.fbq('consent', 'grant');
    return;
  }

  const fbqFn: NonNullable<Window['fbq']> = function (...args: unknown[]) {
    if (fbqFn.callMethod) {
      fbqFn.callMethod(...args);
    } else {
      fbqFn.queue?.push(args);
    }
  };
  fbqFn.push = fbqFn;
  fbqFn.loaded = true;
  fbqFn.version = '2.0';
  fbqFn.queue = [];
  window.fbq = fbqFn;
  window._fbq = fbqFn;

  if (!document.getElementById(scriptId)) {
    const script = document.createElement('script');
    script.id = scriptId;
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
  }

  window.fbq('consent', 'grant');
  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');
}

/**
 * Sets Google Consent Mode v2 defaults before any optional analytics or marketing tag loads,
 * then applies saved visitor choices if present.
 */
export function initializeConsentMode(): CookiePreferences | null {
  if (typeof window === 'undefined') return null;
  ensureGtagStub();

  const stored = readStoredConsent();

  window.gtag?.('consent', 'default', {
    analytics_storage: stored?.analytics ? 'granted' : 'denied',
    ad_storage: stored?.marketing ? 'granted' : 'denied',
    ad_user_data: stored?.marketing ? 'granted' : 'denied',
    ad_personalization: stored?.marketing ? 'granted' : 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
  });

  if (stored) {
    applyConsentIntegrations(stored);
  }

  return stored;
}

export function applyConsentIntegrations(prefs: CookiePreferences): void {
  if (typeof window === 'undefined') return;
  ensureGtagStub();

  window.gtag?.('consent', 'update', {
    analytics_storage: prefs.analytics ? 'granted' : 'denied',
    ad_storage: prefs.marketing ? 'granted' : 'denied',
    ad_user_data: prefs.marketing ? 'granted' : 'denied',
    ad_personalization: prefs.marketing ? 'granted' : 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
  });

  const ga4Id = (import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined)?.trim();
  const metaPixelId = (import.meta.env.VITE_META_PIXEL_ID as string | undefined)?.trim();

  if (prefs.analytics) {
    if (ga4Id && /^G-[A-Z0-9]+$/i.test(ga4Id)) {
      loadGoogleAnalytics(ga4Id);
    }
  } else {
    expireCookieByPrefix(['_ga', '_gid', '_gat']);
  }

  if (prefs.marketing) {
    if (metaPixelId && /^\d{8,20}$/.test(metaPixelId)) {
      loadMetaPixel(metaPixelId);
    }
  } else {
    if (window.fbq) {
      window.fbq('consent', 'revoke');
    }
    expireCookieByPrefix(['_fbp', '_fbc', '_gcl_']);
  }

  window.dispatchEvent(new CustomEvent('brightpeak:consent-updated', { detail: prefs }));
}

export function saveCookiePreferences(
  choices: Pick<CookiePreferences, 'analytics' | 'marketing'>
): CookiePreferences {
  const next: CookiePreferences = {
    version: CONSENT_VERSION,
    essential: true,
    analytics: choices.analytics,
    marketing: choices.marketing,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota / private mode failures
    }
  }

  writeConsentCookie(next);
  applyConsentIntegrations(next);
  return next;
}

/**
 * Helper for BrightPeak pages to emit consent-aware page views when GA4 or Meta Pixel is active.
 */
export function trackConsentAwarePageView(path: string, title: string): void {
  const stored = readStoredConsent();
  if (!stored) return;

  if (stored.analytics && window.gtag) {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_title: title,
    });
  }
  if (stored.marketing && window.fbq) {
    window.fbq('track', 'PageView');
  }
}
