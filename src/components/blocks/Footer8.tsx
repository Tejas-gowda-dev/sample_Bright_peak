import { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Globe, Lock, Mail, PhoneCall } from 'lucide-react';
import studioArchitectureImg from '../../assets/images/studio_architecture_1796412667790.jpg';
import { BRAND, INDUSTRIES, SERVICES, type NavTarget } from '../../data/siteData';
import type { NavigateOptions } from '../../hooks/useRouter';
import { BrightPeakLogo } from '../BrightPeakLogo';
import { GlassButton } from '../ui/GlassButton';
import {
  LiquidGlassWordmarkFooter,
  type GlassFooterLinkGroup,
} from '../ui/liquid-glass-wordmark-footer';

export interface Footer8Props {
  onNavigate: (to: NavTarget, options?: NavigateOptions) => void;
  onScrollTop: () => void;
  onOpenCookieSettings: () => void;
  reducedMotion: boolean;
}

const FOOTER_COMPANY_LINKS: { label: string; to: NavTarget }[] = [
  { label: 'Home', to: '/' },
  { label: 'Core Services', to: '/services' },
  { label: 'About & Credibility', to: '/about' },
  { label: 'Capability Previews', to: '/work' },
  { label: 'Resources & Playbooks', to: '/insights' },
  { label: 'Free Website Audit', to: '#quick-inquiry' },
];

function AscendingPeakPrismMark() {
  return (
    <svg
      width="30"
      height="26"
      viewBox="0 0 38 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M2 28L14.8 4.5L23.6 20.4L18.8 28H2Z" fill="#02998D" />
      <path
        d="M14.8 4.5L23.6 20.4L18.8 28H11.4L14.8 4.5Z"
        fill="#011E25"
        fillOpacity="0.22"
      />
      <path d="M18.8 28L26.8 14.2L35.5 28H18.8Z" fill="#38D3C4" fillOpacity="0.85" />
      <path d="M14.8 4.5L19.4 12.6L14.8 10.2L10.2 12.6L14.8 4.5Z" fill="#011E25" />
      <path
        d="M17.5 21.5L32.5 8.5M32.5 8.5H24.8M32.5 8.5V16.2"
        stroke="#011E25"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Footer8({
  onNavigate,
  onScrollTop,
  onOpenCookieSettings,
  reducedMotion,
}: Footer8Props) {
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const year = new Date().getFullYear();

  // Dedicated Free Website Audit Signup Form state in Footer
  const [auditWebsiteOrBusiness, setAuditWebsiteOrBusiness] = useState('');
  const [auditContact, setAuditContact] = useState('');
  const [auditFocus, setAuditFocus] = useState(SERVICES[0].title);
  const [auditStatus, setAuditStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [auditError, setAuditError] = useState('');
  const [auditRefId, setAuditRefId] = useState('');

  const groups: GlassFooterLinkGroup[] = [
    {
      title: 'Core Services',
      links: SERVICES.map((svc) => ({
        label: svc.title,
        href: '/services',
        onClick: () => onNavigate('/services', { service: svc.title }),
      })),
    },
    {
      title: 'Industries (8 Verticals)',
      links: INDUSTRIES.map((ind) => ({
        label: ind.name,
        href: `/industries`,
        onClick: () => onNavigate('/industries', { industry: ind.id }),
      })),
    },
    {
      title: 'Quick Links',
      links: [
        ...FOOTER_COMPANY_LINKS.map((item) => ({
          label: item.label,
          href: item.to,
          onClick: () => onNavigate(item.to),
        })),
        {
          label: BRAND.email,
          href: `mailto:${BRAND.email}`,
        },
      ],
    },
  ];

  const handleAuditFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const business = auditWebsiteOrBusiness.trim();
    const contact = auditContact.trim();

    if (business.length < 2) {
      setAuditStatus('error');
      setAuditError('Please enter your business name or website URL.');
      return;
    }

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact);
    const digits = contact.replace(/[^\d]/g, '');
    const isPhone = digits.length >= 7 && digits.length <= 15;

    if (!isEmail && !isPhone) {
      setAuditStatus('error');
      setAuditError('Please enter a valid WhatsApp number or email address.');
      return;
    }

    setAuditStatus('submitting');
    setAuditError('');

    try {
      const payload = isPhone
        ? {
            mode: 'quick-whatsapp',
            service: auditFocus,
            timeline: 'Free Website Audit Request',
            whatsappNumber: contact,
            pagePath: '/footer-audit-form',
          }
        : {
            name: business,
            email: contact,
            company: business,
            service: auditFocus,
            timeline: 'Free Website Audit Request',
            message: `Requested Free Website & Growth Audit for ${business} (${auditFocus}).`,
          };

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok?: boolean; referenceId?: string; error?: string };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Could not submit request. Please try again.');
      }
      setAuditRefId(data.referenceId || 'BP-AUDIT');
      setAuditStatus('success');
      setAuditWebsiteOrBusiness('');
      setAuditContact('');
    } catch (err) {
      setAuditStatus('error');
      setAuditError(
        err instanceof Error ? err.message : 'Could not submit audit request. Please try again.'
      );
    }
  };

  const handleSubscribe = async (email: string) => {
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      throw new Error('Invalid email');
    }
    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Footer Audit Subscriber',
        email: trimmed,
        company: '',
        service: 'Website Design & Development',
        timeline: 'Free Website Audit',
        message: 'Requested Free Website & Growth Audit tips from the footer form.',
      }),
    }).catch(() => undefined);
  };

  return (
    <div className="relative bg-white overflow-x-clip border-t border-[#DCE8E4] pb-16 sm:pb-8">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-10">
        {/* Free Website Audit Signup Form Block inside Footer */}
        <div className="rounded-[28px] bg-[#F2F8F6] border border-[#DCE8E4] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <BrightPeakLogo variant="dark" />
              <span className="text-xs font-mono font-semibold text-[#02998D]">
                FREE AUDIT DESK
              </span>
            </div>
            <h3 className="font-[Sora] text-2xl sm:text-3xl font-semibold tracking-tight text-[#011E25]">
              Request Your Free Website &amp; Growth Audit
            </h3>
            <p className="text-sm leading-relaxed text-[#526865]">
              Share your business name (or current website URL) and your WhatsApp number or email.
              We will send a custom video or PDF breakdown of your mobile speed, Google rankings,
              and lead opportunities.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#011E25]">
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#02998D] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#02998D]" />
                <span>{BRAND.email}</span>
              </a>
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-[#02998D] transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#02998D]" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            {auditStatus === 'success' ? (
              <div className="rounded-2xl bg-white border border-[#02998D] p-6 text-left space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-[Sora] text-base font-semibold text-[#011E25]">
                    <CheckCircle2 className="w-5 h-5 text-[#02998D]" />
                    <span>Free Website Audit Request Received</span>
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#02998D] tabular-nums">
                    Ref: {auditRefId}
                  </span>
                </div>
                <p className="text-sm text-[#526865]">
                  Our team is reviewing your details and will share your personalized website, SEO,
                  and ad growth audit shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setAuditStatus('idle')}
                  className="text-xs font-semibold text-[#02998D] hover:text-[#011E25] transition-colors cursor-pointer"
                >
                  Submit another website for audit
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleAuditFormSubmit}
                noValidate
                className="rounded-2xl bg-white border border-[#DCE8E4] p-5 sm:p-6 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label
                      htmlFor="footer-audit-business"
                      className="block text-xs font-semibold text-[#011E25] mb-1.5"
                    >
                      Business Name or Website URL
                    </label>
                    <div className="relative">
                      <Globe className="w-4 h-4 text-[#526865] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="footer-audit-business"
                        type="text"
                        value={auditWebsiteOrBusiness}
                        onChange={(e) => setAuditWebsiteOrBusiness(e.target.value)}
                        placeholder="e.g. apexclinic.in or Apex Clinic"
                        className="w-full rounded-xl bg-[#F2F8F6] border border-[#DCE8E4] focus:border-[#02998D] pl-9 pr-3 py-2.5 text-xs text-[#011E25] placeholder:text-[#526865]/70 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="footer-audit-contact"
                      className="block text-xs font-semibold text-[#011E25] mb-1.5"
                    >
                      WhatsApp Number or Email
                    </label>
                    <input
                      id="footer-audit-contact"
                      type="text"
                      value={auditContact}
                      onChange={(e) => setAuditContact(e.target.value)}
                      placeholder="+91 98450... or you@company.com"
                      className="w-full rounded-xl bg-[#F2F8F6] border border-[#DCE8E4] focus:border-[#02998D] px-3 py-2.5 text-xs text-[#011E25] placeholder:text-[#526865]/70 outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="footer-audit-service"
                      className="block text-xs font-semibold text-[#011E25] mb-1.5"
                    >
                      Primary Growth Focus
                    </label>
                    <select
                      id="footer-audit-service"
                      value={auditFocus}
                      onChange={(e) => setAuditFocus(e.target.value)}
                      className="w-full rounded-xl bg-[#F2F8F6] border border-[#DCE8E4] focus:border-[#02998D] px-3 py-2.5 text-xs text-[#011E25] outline-none"
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {auditStatus === 'error' && auditError && (
                  <p role="alert" className="text-xs font-medium text-red-600">
                    {auditError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="inline-flex items-center gap-1.5 text-[11.5px] text-[#526865]">
                    <Lock className="w-3.5 h-3.5 text-[#02998D]" />
                    <span>100% free audit · Sent directly to your WhatsApp or inbox</span>
                  </span>

                  <GlassButton
                    type="submit"
                    tone="teal"
                    size="sm"
                    disabled={auditStatus === 'submitting'}
                  >
                    <span>
                      {auditStatus === 'submitting'
                        ? 'Sending Audit Request...'
                        : 'Get My Free Website Audit'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </GlassButton>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Framed Soft Studio Refraction Stage with Ascending Peak Prism Mark, Quick Links & 8 Industry Links */}
        <div className="relative isolate rounded-[32px] overflow-hidden border border-[#DCE8E4] px-3 py-6 sm:px-10 sm:py-12 shadow-[0_20px_54px_rgba(1,30,37,0.06)]">
          <div
            ref={sceneRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20 bg-cover bg-center scale-105"
            style={{ backgroundImage: `url("${studioArchitectureImg}")` }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white/76 via-[#F2F8F6]/68 to-white/82"
          />

          <LiquidGlassWordmarkFooter
            wordmark={BRAND.name}
            brand={BRAND.name}
            brandHref="/"
            onBrandClick={() => onNavigate('/')}
            brandIcon={<AscendingPeakPrismMark />}
            title={BRAND.tagline}
            description={BRAND.footerSubcopy}
            theme="light"
            accent="#02998D"
            glass={{
              blur: 18,
              opacity: 0.44,
              saturation: 1.35,
              edge: 0.88,
              distortion: 26,
              tint: '#F2F8F6',
            }}
            depth={0.28}
            motion={!reducedMotion}
            motionIntensity={reducedMotion ? 0 : 0.9}
            rippleStrength={reducedMotion ? 0 : 0.85}
            cursorSize={32}
            showCursor={!reducedMotion}
            refractionImage={studioArchitectureImg}
            refractionTargetRef={sceneRef}
            refractionOverlay="rgba(242, 248, 246, 0.56)"
            groups={groups}
            copyright={`© ${year} ${BRAND.name} · 100% Client Ownership · Mobile-First Speed · Direct Lead Focus`}
            subscriptionNote="Enter your email for monthly website speed, Google SEO, and ad conversion playbooks."
            onSubscribe={handleSubscribe}
            bottomLinks={
              <>
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/privacy');
                  }}
                  className="hover:text-[#02998D] underline underline-offset-4 decoration-[#011E25]/40 hover:decoration-[#02998D] transition-colors"
                >
                  Privacy Policy
                </a>
                <button
                  type="button"
                  onClick={onOpenCookieSettings}
                  className="hover:text-[#02998D] underline underline-offset-4 decoration-[#011E25]/40 hover:decoration-[#02998D] transition-colors"
                >
                  Cookie settings
                </button>
                <button
                  type="button"
                  onClick={onScrollTop}
                  className="hover:text-[#02998D] underline underline-offset-4 decoration-[#011E25]/40 hover:decoration-[#02998D] transition-colors"
                >
                  Back to top
                </button>
              </>
            }
          />
        </div>
      </div>
    </div>
  );
}
