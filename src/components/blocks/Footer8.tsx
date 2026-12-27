import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, getServiceRoute, type NavTarget } from '../../data/siteData';
import type { NavigateOptions } from '../../hooks/useRouter';
import { BrightPeakLogo } from '../BrightPeakLogo';
import { WhatsAppGlyph } from '../QuickWhatsAppQuiz';

export interface Footer8Props {
  onNavigate: (to: NavTarget, options?: NavigateOptions) => void;
  onScrollTop: () => void;
  onOpenCookieSettings: () => void;
  reducedMotion: boolean;
}

const QUICK_LINKS: { label: string; to: NavTarget; hash?: string }[] = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/', hash: 'services' },
  { label: 'Process', to: '/', hash: 'our-process' },
  { label: 'Industries', to: '/', hash: 'industries' },
  { label: 'About', to: '/', hash: 'about-brightpeak' },
  { label: 'FAQs', to: '/', hash: 'faq' },
  { label: 'Contact', to: '/', hash: 'quick-inquiry' },
];

const SERVICE_LINKS: { label: string; serviceId: string }[] = [
  { label: 'Website Design & Development', serviceId: 'web-design-development' },
  { label: 'Website Redesign', serviceId: 'website-redesign' },
  { label: 'E-Commerce Solutions', serviceId: 'ecommerce-solutions' },
  { label: 'Website Maintenance', serviceId: 'website-maintenance' },
  { label: 'Search Engine Optimization (SEO)', serviceId: 'seo' },
  { label: 'Google Ads & Meta Ads', serviceId: 'google-meta-ads' },
  { label: 'Domain, Hosting & Support', serviceId: 'domain-hosting-support' },
  { label: 'WhatsApp & Lead Routing', serviceId: 'whatsapp-lead-routing' },
];

export function Footer8({ onNavigate, onScrollTop }: Footer8Props) {
  const [auditEmail, setAuditEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const envWhatsApp =
    typeof import.meta !== 'undefined' ? import.meta.env?.VITE_WHATSAPP_NUMBER : undefined;
  const rawWhatsApp =
    typeof envWhatsApp === 'string' && envWhatsApp.trim()
      ? envWhatsApp.trim()
      : BRAND.whatsappNumber;
  const whatsappDigits = rawWhatsApp.replace(/\D+/g, '') || BRAND.whatsappNumber;
  const whatsappHref = `https://wa.me/${whatsappDigits}`;

  const handleAuditSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = auditEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'audit-signup',
          email: trimmed,
          pagePath: window.location.pathname,
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        referenceId?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setErrorMsg(data?.error || 'Could not send your request. Please try again.');
        return;
      }

      setSubmittedRef(data.referenceId || 'SENT');
      setAuditEmail('');
    } catch {
      setErrorMsg('Network error. Please try again or reach us on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F4F8FB] px-2.5 sm:px-5 lg:px-6 pb-2.5 sm:pb-5 lg:pb-6">
      <footer className="footer-navy rounded-[24px] sm:rounded-[36px] lg:rounded-[44px] text-[#F4F8FB] pt-12 sm:pt-20 pb-28 sm:pb-24 lg:pb-14 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
                onScrollTop();
              }}
              aria-label={`${BRAND.name} home`}
              className="inline-flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00B8A9]"
            >
              <BrightPeakLogo variant="light" compact={false} />
            </a>

            <p className="text-sm sm:text-[15px] leading-[1.65] text-[#CBD5E1] max-w-[300px]">
              Custom Web Design, Full-Stack Development, SEO &amp; Digital Growth
            </p>

            <a
              href="https://brightpeak.co.in"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
                onScrollTop();
              }}
              className="text-sm font-semibold text-[#00B8A9] hover:text-white transition-colors"
            >
              BrightPeak.co.in
            </a>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-[Sora] text-sm font-bold text-white mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.hash ? `/#${item.hash}` : item.to}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.to, item.hash ? { hash: item.hash } : undefined);
                    }}
                    className="text-sm text-[#CBD5E1] hover:text-[#00B8A9] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B8A9]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h2 className="font-[Sora] text-sm font-bold text-white mb-4">
              Services
            </h2>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={getServiceRoute(item.serviceId)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(getServiceRoute(item.serviceId));
                    }}
                    className="text-sm text-[#CBD5E1] hover:text-[#00B8A9] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B8A9]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact + Compact Email / Audit Signup */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h2 className="font-[Sora] text-sm font-bold text-white mb-4">
                Contact
              </h2>
              <ul className="space-y-3 text-sm text-[#CBD5E1]">
                <li>
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center gap-2.5 hover:text-[#00B8A9] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#00B8A9] shrink-0" aria-hidden="true" />
                    <span>{BRAND.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#00B8A9] transition-colors"
                  >
                    <WhatsAppGlyph className="w-4 h-4 text-[#00B8A9] shrink-0" />
                    <span>WhatsApp Support</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="inline-flex items-center gap-2.5 hover:text-[#00B8A9] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#00B8A9] shrink-0" aria-hidden="true" />
                    <span>{BRAND.email}</span>
                  </a>
                </li>
                <li className="inline-flex items-start gap-2.5 leading-relaxed">
                  <MapPin className="w-4 h-4 text-[#00B8A9] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{BRAND.address}</span>
                </li>
              </ul>
            </div>

            {/* Compact Email / Audit Signup */}
            <div className="pt-1">
              <p className="text-xs font-semibold text-white mb-2">
                Free Website Audit
              </p>

              {submittedRef ? (
                <div className="flex items-start gap-2 rounded-xl bg-white px-3.5 py-2.5 text-xs text-[#081A33]">
                  <CheckCircle2
                    className="w-4 h-4 text-[#00B8A9] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Received. We&apos;ll send your audit details shortly.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleAuditSubmit} noValidate className="space-y-2">
                  <div className="flex items-center rounded-xl bg-white p-1.5 shadow-[0_6px_18px_rgba(8,26,51,0.06)]">
                    <label htmlFor="footer-audit-email" className="sr-only">
                      Email address for a free website audit
                    </label>
                    <input
                      id="footer-audit-email"
                      type="email"
                      value={auditEmail}
                      onChange={(e) => {
                        setAuditEmail(e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      placeholder="Your email for a free audit"
                      className="min-w-0 flex-1 bg-transparent px-2.5 py-1.5 text-sm text-[#081A33] placeholder:text-[#475569] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      aria-label="Request free website audit"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FF7A1A] text-white hover:bg-[#E5670B] transition-colors disabled:opacity-60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A]"
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                  {errorMsg && (
                    <p className="text-xs text-[#FCA5A5] leading-relaxed" role="alert">
                      {errorMsg}{' '}
                      <a
                        href={`${whatsappHref}?text=${encodeURIComponent(
                          'Hello BrightPeak, I would like a free website audit.'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-semibold text-white hover:text-[#7FE0D6]"
                      >
                        Message us on WhatsApp
                      </a>
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#CBD5E1]">
          <p className="text-center sm:text-left">
            © 2026 BrightPeak (brightpeak.co.in). All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy');
              }}
              className="hover:text-[#00B8A9] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B8A9]"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true">|</span>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/terms');
              }}
              className="hover:text-[#00B8A9] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B8A9]"
            >
              Terms of Service
            </a>
          </div>
        </div>
        </div>
      </footer>
    </div>
  );
}
