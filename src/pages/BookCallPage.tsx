import { Mail, PhoneCall } from 'lucide-react';
import { BRAND, SERVICES, type NavTarget } from '../data/siteData';
import type { NavigateOptions } from '../hooks/useRouter';
import { buildDirectWhatsAppHref, openExternalLinkSafely } from '../utils/contact';
import { QuickWhatsAppQuiz, WhatsAppGlyph } from '../components/QuickWhatsAppQuiz';
import { GlassButton } from '../components/ui/GlassButton';

interface BookCallPageProps {
  initialService?: string;
  onNavigate: (to: NavTarget, options?: NavigateOptions) => void;
  reducedMotion: boolean;
}

export function BookCallPage({
  initialService,
  reducedMotion,
}: BookCallPageProps) {
  const focusService =
    initialService && SERVICES.some((s) => s.title === initialService)
      ? initialService
      : SERVICES[0].title;

  const handleDirectWhatsApp = () => {
    const href = buildDirectWhatsAppHref(
      BRAND.whatsappNumber,
      `Hi BrightPeak! I'd like to book a strategy call regarding ${focusService}.`
    );
    openExternalLinkSafely(href);
  };

  return (
    <div className="bg-white text-[#011E25]">
      {/* Page Intro Header */}
      <section className="bg-[#F2F8F6] pt-32 sm:pt-36 pb-12 sm:pb-16">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <h1 className="font-[Sora] text-3xl sm:text-5xl font-semibold leading-[1.12] text-[#011E25]">
              Book a Strategy Call with BrightPeak
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#3D5754] max-w-2xl">
              Spend 20 focused minutes walking through your website, local search visibility, or
              ad funnel. Clear recommendations, transparent scope, and zero sales pressure.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <GlassButton as="a" tone="teal" size="md" href={BRAND.phoneHref}>
                <PhoneCall
                  className={`w-4 h-4 shrink-0 ${reducedMotion ? '' : 'icon-ring-motion'}`}
                />
                <span>Call {BRAND.phoneDisplay}</span>
              </GlassButton>
              <GlassButton tone="water" size="md" onClick={handleDirectWhatsApp}>
                <WhatsAppGlyph
                  className={`w-4 h-4 text-[#02998D] shrink-0 ${
                    reducedMotion ? '' : 'icon-ring-motion-delayed'
                  }`}
                />
                <span>Chat on WhatsApp</span>
              </GlassButton>
              <GlassButton as="a" tone="water" size="md" href={`mailto:${BRAND.email}`}>
                <Mail className="w-4 h-4 text-[#02998D] shrink-0" />
                <span>{BRAND.email}</span>
              </GlassButton>
            </div>
          </div>
        </div>
      </section>

      {/* Main Liquid-Glass 20-Second WhatsApp Conversation Section */}
      <section className="relative overflow-hidden bg-[#DCECE8] py-14 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-16 w-[380px] h-[380px] rounded-full bg-[#38D3C4]/35 blur-[90px]" />
          <div className="absolute bottom-[-18%] right-[-8%] w-[420px] h-[420px] rounded-full bg-[#02998D]/28 blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="rounded-[32px] bg-white/36 backdrop-blur-2xl backdrop-saturate-[185%] border border-white/80 p-6 sm:p-10 lg:p-12 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),0_26px_64px_-22px_rgba(1,30,37,0.22)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5">
                <h2 className="font-[Sora] text-2xl sm:text-3xl font-semibold leading-[1.15] text-[#011E25]">
                  Start a real conversation in 20 seconds
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#28454B]">
                  Pick what you need, tap your timeline, and share your WhatsApp number. Your
                  answers land straight on our WhatsApp so we can hop on a call right away.
                </p>

                <p className="mt-6 flex flex-wrap items-center gap-2 text-sm text-[#011E25] font-medium">
                  <span>One question at a time</span>
                  <span aria-hidden="true" className="text-[#02998D]">
                    ·
                  </span>
                  <span>No spam</span>
                  <span aria-hidden="true" className="text-[#02998D]">
                    ·
                  </span>
                  <span>Fast human reply</span>
                </p>
              </div>

              <div className="lg:col-span-7">
                <QuickWhatsAppQuiz
                  variant="inline"
                  surface="glass"
                  preselectedService={initialService}
                  currentRoute="/book-a-call"
                  reducedMotion={reducedMotion}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Typographic Expectations Breakdown */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <h2 className="font-[Sora] text-2xl sm:text-3xl font-semibold text-[#011E25] max-w-2xl">
            What happens on your 20-minute strategy call
          </h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <h3 className="font-[Sora] text-lg font-semibold text-[#011E25]">
                Live review of where you stand
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#526865]">
                We look at your current website speed, mobile layout, Google visibility, and lead
                capture flow together in real time.
              </p>
            </div>
            <div>
              <h3 className="font-[Sora] text-lg font-semibold text-[#011E25]">
                Clear priorities without fluff
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#526865]">
                You get honest advice on what will actually bring customers fastest—whether that
                is a faster site, local SEO, or targeted Google and Meta ads.
              </p>
            </div>
            <div>
              <h3 className="font-[Sora] text-lg font-semibold text-[#011E25]">
                Transparent scope and ownership
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#526865]">
                If we are a good fit, we follow up with a clear timeline and fixed scope where you
                keep full ownership of your domain, website, and ad accounts.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
