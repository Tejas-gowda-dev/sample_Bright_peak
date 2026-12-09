import { useRef } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_PEAK } from '../../animations/gsapSetup';
import { BRAND, type NavTarget } from '../../data/siteData';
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

  return (
    <section
      ref={sectionRef}
      aria-labelledby="next-project-heading"
      className="relative z-20 bg-white py-16 sm:py-24 border-b border-[#DCE8E4] shadow-[0_18px_44px_rgba(1,30,37,0.05)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="relative rounded-[24px] sm:rounded-[28px] overflow-hidden bg-white/75 backdrop-blur-md border border-[#DCE8E4] px-5 sm:px-12 py-12 sm:py-24 text-center shadow-[0_20px_54px_rgba(1,30,37,0.06)]">
          {/* Subtle Soft Mist Studio Backdrop on Light Ground */}
          <img
            src={BRAND.studioImage}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.1] blur-2xl scale-110"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/75 via-white/85 to-white/95"
          />

          {/* Centered Editorial Copy & Dual Frosted Glass Pill Actions */}
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <span className="next-project-reveal inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/85 border border-[#DCE8E4] text-[11px] font-semibold tracking-[0.18em] uppercase text-[#02998D] mb-5 sm:mb-6">
              Start Something Built to Last
            </span>

            <ScrollRevealText
              id="next-project-heading"
              as="h2"
              mode="reveal"
              reducedMotion={reducedMotion}
              text="Build your next project with us."
              className="font-[Sora] text-[1.85rem] sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.1] text-[#011E25]"
            />

            <p className="next-project-reveal mt-4 sm:mt-5 text-[15px] sm:text-base leading-[1.68] text-[#607471] max-w-xl">
              You focus on running your business. We&apos;ll build the website, app, and connected
              systems that help it grow — and stay with you every step of the way.
            </p>

            {/* Dual Frosted Liquid-Glass Pill Buttons */}
            <div className="next-project-reveal mt-8 sm:mt-9 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
              <GlassButton
                tone="teal"
                size="lg"
                onClick={() => onNavigate('#quick-inquiry')}
                className="w-full sm:w-auto"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4 shrink-0 text-white transition-transform duration-200 group-hover/glass:translate-x-0.5" />
              </GlassButton>

              <GlassButton
                as="a"
                tone="light"
                size="lg"
                href={`mailto:${BRAND.email}`}
                className="w-full sm:w-auto"
              >
                <Mail className="w-4 h-4 shrink-0 text-[#02998D]" />
                <span className="truncate">{BRAND.email}</span>
              </GlassButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
