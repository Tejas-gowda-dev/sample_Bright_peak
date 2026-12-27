import { ArrowRight, Cookie, Lock, ShieldCheck } from 'lucide-react';
import { BRAND, type NavTarget } from '../data/siteData';
import type { CookiePreferences } from '../utils/cookieConsent';
import { GlassButton } from '../components/ui/GlassButton';

interface PrivacyPageProps {
  cookiePreferences: CookiePreferences | null;
  onOpenCookieSettings: () => void;
  onNavigate: (to: NavTarget) => void;
  reducedMotion: boolean;
}

export function PrivacyPage({
  cookiePreferences,
  onOpenCookieSettings,
  onNavigate,
}: PrivacyPageProps) {
  const analyticsStatus = cookiePreferences
    ? cookiePreferences.analytics
      ? 'Allowed'
      : 'Disabled'
    : 'Not yet selected';

  const marketingStatus = cookiePreferences
    ? cookiePreferences.marketing
      ? 'Allowed'
      : 'Disabled'
    : 'Not yet selected';

  return (
    <div className="pt-[88px] sage-mint-gradient text-[#081A33]">
      {/* Header */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <h1 className="font-[Sora] text-3xl sm:text-5xl font-extrabold leading-[1.1] text-[#081A33]">
            How BrightPeak protects your data and uses cookies
          </h1>
          <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.6] text-[#334155] max-w-2xl">
            Transparency is part of how we build websites, SEO foundations, and paid ad campaigns.
            Below is a plain-language overview of what information we collect, how cookie consent
            works on this website, and how you can update your choices at any time.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <GlassButton tone="teal" onClick={onOpenCookieSettings}>
              <Cookie className="w-4 h-4" />
              <span>Manage Cookie Settings</span>
            </GlassButton>
            <GlassButton
              as="a"
              tone="light"
              href={`mailto:${BRAND.email}`}
              className="max-w-full"
            >
              <span className="truncate">Privacy inquiries: {BRAND.email}</span>
            </GlassButton>
          </div>
        </div>
      </section>

      {/* Current Consent Status + Cookie Breakdown */}
      <section className="pb-20">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="rounded-2xl bg-white border border-[#D5E2ED] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6">
              <div>
                <h2 className="font-[Sora] text-xl font-bold text-[#081A33]">
                  Your current cookie preferences
                </h2>
                <p className="mt-1 text-sm text-[#334155]">
                  Stored locally in your browser with Google Consent Mode v2 enforcement.
                </p>
              </div>
              <GlassButton tone="light" size="sm" onClick={onOpenCookieSettings}>
                Update choices
              </GlassButton>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl bg-[#F4F8FB] p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-[Sora] text-sm font-bold text-[#081A33]">Essential</h3>
                  <span className="text-xs font-semibold text-[#00B8A9]">Always on</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                  Powers core site navigation, strategy-call inquiry submission, WhatsApp quick
                  composer state, and remembers your cookie choice for 180 days.
                </p>
              </div>

              <div className="rounded-xl bg-[#F4F8FB] p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-[Sora] text-sm font-bold text-[#081A33]">Analytics</h3>
                  <span className="text-xs font-semibold text-[#081A33]">{analyticsStatus}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                  Loaded strictly after your consent. Helps BrightPeak measure visit counts, Core
                  Web Vitals, and which service pages answer visitor questions best via Google
                  Analytics (GA4).
                </p>
              </div>

              <div className="rounded-xl bg-[#F4F8FB] p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-[Sora] text-sm font-bold text-[#081A33]">Marketing</h3>
                  <span className="text-xs font-semibold text-[#081A33]">{marketingStatus}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                  Loaded strictly after your consent. Measures Google Ads and Meta Pixel campaign
                  performance so we only invest in outreach relevant to businesses seeking websites
                  and digital growth.
                </p>
              </div>
            </div>
          </div>

          {/* Core Privacy Commitments */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="rounded-2xl bg-white border border-[#D5E2ED] p-6 sm:p-8">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F4F8FB] text-[#00B8A9]">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <h2 className="mt-4 font-[Sora] text-lg font-bold text-[#081A33]">
                Information you share with us
              </h2>
              <p className="mt-3 text-[16px] leading-[1.6] text-[#334155]">
                When you book a strategy call, submit our project inquiry form, email{' '}
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-[#081A33] underline underline-offset-4 hover:text-[#00B8A9]"
                >
                  {BRAND.email}
                </a>
                , or message us on WhatsApp, we collect only the contact details and project context
                you intentionally submit so we can respond and prepare tailored recommendations.
              </p>
            </article>

            <article className="rounded-2xl bg-white border border-[#D5E2ED] p-6 sm:p-8">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F4F8FB] text-[#00B8A9]">
                <Lock className="w-5 h-5" />
              </span>
              <h2 className="mt-4 font-[Sora] text-lg font-bold text-[#081A33]">
                How we safeguard &amp; retain data
              </h2>
              <p className="mt-3 text-[16px] leading-[1.6] text-[#334155]">
                We never sell, rent, or trade client or inquiry data to third-party brokers. Optional
                analytics and ad pixels remain blocked by default until you opt in, and revoking
                consent clears non-essential tracking cookies immediately. You can request access,
                correction, or deletion of your inquiry data at any time by emailing{' '}
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-[#081A33] underline underline-offset-4 hover:text-[#00B8A9]"
                >
                  {BRAND.email}
                </a>
                .
              </p>
            </article>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white border border-[#D5E2ED] text-[#081A33] p-6 sm:p-8 shadow-[0_8px_28px_rgba(8,26,51,0.04)]">
            <div>
              <h2 className="font-[Sora] text-lg font-bold text-[#081A33]">
                Questions about privacy or a new project?
              </h2>
              <p className="mt-1 text-sm text-[#334155]">
                Reach the BrightPeak team directly or book a free strategy call.
              </p>
            </div>
            <GlassButton tone="orange" onClick={() => onNavigate('/book-a-call')}>
              <span>Book a Call</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/glass:translate-x-0.5" />
            </GlassButton>
          </div>
        </div>
      </section>
    </div>
  );
}
