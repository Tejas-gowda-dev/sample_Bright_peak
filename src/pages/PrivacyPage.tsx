import { useRef } from 'react';
import { ArrowRight, Cookie, Lock, ShieldCheck } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_PEAK } from '../animations/gsapSetup';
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
  reducedMotion,
}: PrivacyPageProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (reducedMotion || !pageRef.current) return;
      gsap.from('.privacy-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
      });
    },
    { scope: pageRef, dependencies: [reducedMotion] }
  );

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
    <div ref={pageRef} className="pt-[88px] bg-white text-[#011E25]">
      {/* Header */}
      <section className="py-16 sm:py-24 border-b border-[#DCE8E4]">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <p className="privacy-reveal text-xs font-medium text-[#02998D] mb-4">
            Privacy &amp; Cookie Policy
          </p>
          <h1 className="privacy-reveal font-[Sora] text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.1] text-[#011E25]">
            How BrightPeak protects your data and uses cookies.
          </h1>
          <p className="privacy-reveal mt-5 text-base leading-relaxed text-[#607471] max-w-2xl">
            Transparency is part of how we build websites, apps, and connected digital systems.
            Below is a plain-language overview of what information we collect, how cookie consent
            works on this website, and how you can update your choices at any time.
          </p>

          <div className="privacy-reveal mt-8 flex flex-wrap items-center gap-3">
            <GlassButton tone="teal" onClick={onOpenCookieSettings}>
              <Cookie className="w-4 h-4" />
              <span>Manage Cookie Settings</span>
            </GlassButton>
            <GlassButton as="a" tone="light" href={`mailto:${BRAND.email}`}>
              <span>Privacy inquiries: {BRAND.email}</span>
            </GlassButton>
          </div>
        </div>
      </section>

      {/* Current Consent Status + Cookie Breakdown */}
      <section className="py-16 sm:py-20 border-b border-[#DCE8E4]">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="privacy-reveal rounded-2xl bg-white border border-[#DCE8E4] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DCE8E4]">
              <div>
                <h2 className="font-[Sora] text-xl font-semibold text-[#011E25]">
                  Your current cookie preferences
                </h2>
                <p className="mt-1 text-sm text-[#607471]">
                  Stored locally in your browser with Google Consent Mode v2 enforcement.
                </p>
              </div>
              <GlassButton tone="light" size="sm" onClick={onOpenCookieSettings}>
                Update choices
              </GlassButton>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl bg-[#F2F8F6] border border-[#DCE8E4] p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-[Sora] text-sm font-semibold text-[#011E25]">Essential</h3>
                  <span className="text-xs font-semibold text-[#02998D]">Always on</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#607471]">
                  Powers core site navigation, exploration-call brief submission, WhatsApp quick
                  composer state, and remembers your cookie choice for 180 days.
                </p>
              </div>

              <div className="rounded-xl bg-[#F2F8F6] border border-[#DCE8E4] p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-[Sora] text-sm font-semibold text-[#011E25]">Analytics</h3>
                  <span className="text-xs font-semibold text-[#011E25]">{analyticsStatus}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#607471]">
                  Loaded strictly after your consent. Helps BrightPeak measure visit counts, Core
                  Web Vitals, and which service pages answer visitor questions best via Google
                  Analytics (GA4).
                </p>
              </div>

              <div className="rounded-xl bg-[#F2F8F6] border border-[#DCE8E4] p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-[Sora] text-sm font-semibold text-[#011E25]">Marketing</h3>
                  <span className="text-xs font-semibold text-[#011E25]">{marketingStatus}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#607471]">
                  Loaded strictly after your consent. Measures Google Ads and Meta Pixel campaign
                  performance so we only invest in outreach relevant to businesses seeking web and
                  app builds.
                </p>
              </div>
            </div>
          </div>

          {/* Core Privacy Commitments */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="privacy-reveal rounded-2xl bg-white border border-[#DCE8E4] p-6 sm:p-8">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F2F8F6] border border-[#DCE8E4] text-[#02998D]">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <h2 className="mt-4 font-[Sora] text-lg font-semibold text-[#011E25]">
                Information you share with us
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#607471]">
                When you book a free exploration call, submit our project inquiry form, email{' '}
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-[#011E25] underline underline-offset-4 hover:text-[#02998D]"
                >
                  {BRAND.email}
                </a>
                , or message us on WhatsApp, we collect only the contact details and project context
                you intentionally submit so we can respond and prepare tailored recommendations.
              </p>
            </article>

            <article className="privacy-reveal rounded-2xl bg-white border border-[#DCE8E4] p-6 sm:p-8">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F2F8F6] border border-[#DCE8E4] text-[#02998D]">
                <Lock className="w-5 h-5" />
              </span>
              <h2 className="mt-4 font-[Sora] text-lg font-semibold text-[#011E25]">
                How we safeguard &amp; retain data
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#607471]">
                We never sell, rent, or trade client or inquiry data to third-party brokers. Optional
                analytics and ad pixels remain blocked by default until you opt in, and revoking
                consent clears non-essential tracking cookies immediately. You can request access,
                correction, or deletion of your inquiry data at any time by emailing{' '}
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-[#011E25] underline underline-offset-4 hover:text-[#02998D]"
                >
                  {BRAND.email}
                </a>
                .
              </p>
            </article>
          </div>

          <div className="privacy-reveal flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white border border-[#DCE8E4] text-[#011E25] p-6 sm:p-8 shadow-[0_8px_28px_rgba(1,30,37,0.04)]">
            <div>
              <h2 className="font-[Sora] text-lg font-semibold text-[#011E25]">
                Questions about privacy or a new project?
              </h2>
              <p className="mt-1 text-sm text-[#607471]">
                Reach the BrightPeak studio directly or book a free exploration call.
              </p>
            </div>
            <GlassButton
              as="a"
              tone="teal"
              href="#quick-inquiry"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#quick-inquiry');
              }}
            >
              <span>Book a Free Exploration Call</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/glass:translate-x-0.5" />
            </GlassButton>
          </div>
        </div>
      </section>
    </div>
  );
}
