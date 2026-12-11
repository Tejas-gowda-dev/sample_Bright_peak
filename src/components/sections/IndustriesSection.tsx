import type { ComponentType } from 'react';
import { useRef } from 'react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Flower2,
  GraduationCap,
  HeartPulse,
  ShoppingBag,
  Trophy,
  UtensilsCrossed,
} from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_PEAK } from '../../animations/gsapSetup';
import { INDUSTRIES, type NavTarget } from '../../data/siteData';
import type { NavigateOptions } from '../../hooks/useRouter';
import { AnimatedIcon3D } from '../AnimatedIcon3D';
import { ScrollRevealText } from '../ScrollRevealText';

interface IndustriesSectionProps {
  initialIndustry?: string;
  onNavigate: (to: NavTarget, options?: NavigateOptions) => void;
  reducedMotion: boolean;
}

export const INDUSTRY_ICONS: Record<
  string,
  ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  business: Briefcase,
  'real-estate': Building2,
  sports: Trophy,
  healthcare: HeartPulse,
  food: UtensilsCrossed,
  education: GraduationCap,
  ecommerce: ShoppingBag,
  beauty: Flower2,
};

export function IndustriesSection({ onNavigate, reducedMotion }: IndustriesSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.industry-tile', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.industries-tile-grid',
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="industries"
      ref={sectionRef}
      aria-labelledby="industries-heading"
      className="scroll-mt-28 bg-[#F2F8F6] text-[#011E25] py-20 sm:py-28 border-b border-[#DCE8E4]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Centered Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto pb-12">
          <p className="text-xs sm:text-sm font-semibold text-[#02998D] mb-3">
            05. Industries We Serve · 8 Specialized Verticals
          </p>
          <ScrollRevealText
            id="industries-heading"
            as="h2"
            mode="reveal"
            reducedMotion={reducedMotion}
            text="Tailored websites and customer acquisition systems for 8 core industries."
            className="font-[Sora] text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] leading-[1.16] text-[#011E25]"
          />
          <p className="mt-4 text-sm sm:text-[15.5px] leading-relaxed text-[#526865] max-w-2xl">
            Tap any of the 8 core industries below to open its dedicated industry page and explore
            the specific buyer challenges, solutions, and deliverables we build.
          </p>
        </div>

        {/* 8 Core Industry Cards — Clicking any card goes directly to /industries */}
        <div className="industries-tile-grid scroll-3d-wrap grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {INDUSTRIES.map((industry, idx) => {
            const IconComp = INDUSTRY_ICONS[industry.id] ?? Briefcase;

            return (
              <button
                key={industry.id}
                type="button"
                onClick={() => onNavigate('/industries', { industry: industry.id })}
                className="industry-tile group rounded-2xl bg-white border border-[#DCE8E4] hover:border-[#02998D] p-5 sm:p-6 text-left transition-all duration-200 ease-peak hover:-translate-y-0.5 shadow-[0_8px_24px_rgba(1,30,37,0.04)] hover:shadow-[0_14px_34px_rgba(2,153,141,0.14)] cursor-pointer flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <AnimatedIcon3D
                    icon={IconComp}
                    theme="teal"
                    size="sm"
                    floatDelay={idx * 0.3}
                    reducedMotion={reducedMotion}
                  />
                  <div className="min-w-0 flex-1">
                    <span className="block font-mono text-xs font-semibold tabular-nums text-[#02998D]">
                      0{idx + 1}.
                    </span>
                    <h3 className="mt-0.5 font-[Sora] text-base sm:text-lg font-semibold text-[#011E25] group-hover:text-[#02998D] transition-colors leading-snug">
                      {industry.name}
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#526865] leading-relaxed">
                  {industry.headline}
                </p>

                <div className="pt-3 border-t border-[#DCE8E4] flex items-center justify-between text-xs font-semibold text-[#02998D]">
                  <span>View Industry Details</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
