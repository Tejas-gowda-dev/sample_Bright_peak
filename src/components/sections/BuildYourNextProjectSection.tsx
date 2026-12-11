import { useRef } from 'react';
import { ArrowRight, CheckCircle2, PhoneCall } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_PEAK } from '../../animations/gsapSetup';
import { BRAND, type NavTarget } from '../../data/siteData';
import { buildDirectWhatsAppHref, openExternalLinkSafely } from '../../utils/contact';
import { WhatsAppGlyph } from '../QuickWhatsAppQuiz';
import { GlassButton } from '../ui/GlassButton';
import { ScrollRevealText } from '../ScrollRevealText';

interface BuildYourNextProjectSectionProps {
  onNavigate: (to: NavTarget, options?: { service?: string }) => void;
  reducedMotion: boolean;
}

export function BuildYourNextProjectSection({
  onNavigate,
  reducedMotion,
}: BuildYourNextProjectSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;
      gsap.from('.next-project-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const handleDirectWhatsApp = () => {
    const href = buildDirectWhatsAppHref(
      BRAND.whatsappNumber,
      'Hi BrightPeak, I am ready to turn my website into a lead engine. Can we schedule a free website & growth audit?'
    );
    openExternalLinkSafely(href);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="next-project-heading"
      className="relative z-20 bg-white py-16 sm:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="rounded-2xl bg-[#F2F8F6] px-6 sm:px-12 py-12 sm:py-20 text-center">
          <div className="max-w-3xl mx-auto flex flex-col items-center">
            <ScrollRevealText
              id="next-project-heading"
              as="h2"
              mode="reveal"
              reducedMotion={reducedMotion}
              text="Ready to Turn Your Website Into Your Best Salesperson?"
              className="font-[Sora] text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.14] text-[#011E25]"
            />

            <p className="next-project-reveal mt-5 text-[15px] sm:text-base leading-[1.7] text-[#526865] max-w-2xl">
              Get a free, no-obligation Website and Growth Audit. We will review your mobile load
              speed, Google search visibility, and lead capture and show you a clear plan to bring
              in more qualified customers.
            </p>

            {/* Primary Audit CTA + Instant WhatsApp & Quick-Call Actions */}
            <div className="next-project-reveal mt-8 sm:mt-9 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
              <GlassButton
                tone="teal"
                size="lg"
                onClick={() => onNavigate('#quick-inquiry')}
                className="w-full sm:w-auto"
              >
                <span>Get a Free Website &amp; Growth Audit</span>
                <ArrowRight className="w-4 h-4 shrink-0 text-white" />
              </GlassButton>

              <GlassButton
                tone="dark"
                size="lg"
                onClick={handleDirectWhatsApp}
                className="w-full sm:w-auto"
              >
                <WhatsAppGlyph className="w-4 h-4 shrink-0 text-[#38D3C4]" />
                <span>Chat on WhatsApp</span>
              </GlassButton>

              <GlassButton
                as="a"
                tone="water"
                size="lg"
                href={BRAND.phoneHref}
                className="w-full sm:w-auto"
              >
                <PhoneCall className="w-4 h-4 shrink-0 text-[#02998D]" />
                <span>Quick Call</span>
              </GlassButton>
            </div>

            {/* Unboxed Trust Guarantees */}
            <div className="next-project-reveal mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#526865]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#02998D]" />
                <span>100% Client Ownership</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#02998D]" />
                <span>1–2 Week Launch</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#02998D]" />
                <span>Direct WhatsApp and Call Leads</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
