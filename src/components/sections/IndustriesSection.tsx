import type { ComponentType } from 'react';
import { useEffect, useRef, useState } from 'react';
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
import { AnimatedIcon3D } from '../AnimatedIcon3D';
import { ScrollRevealText } from '../ScrollRevealText';
import { GlassButton } from '../ui/GlassButton';

interface IndustriesSectionProps {
  initialIndustry?: string;
  onNavigate: (to: NavTarget, options?: { service?: string }) => void;
  reducedMotion: boolean;
}

const INDUSTRY_ICONS: Record<string, ComponentType<{ className?: string; strokeWidth?: number }>> =
  {
    business: Briefcase,
    'real-estate': Building2,
    sports: Trophy,
    healthcare: HeartPulse,
    food: UtensilsCrossed,
    education: GraduationCap,
    ecommerce: ShoppingBag,
    beauty: Flower2,
  };

export function IndustriesSection({
  initialIndustry,
  onNavigate,
  reducedMotion,
}: IndustriesSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(() =>
    initialIndustry && INDUSTRIES.some((i) => i.id === initialIndustry)
      ? initialIndustry
      : INDUSTRIES[0].id
  );
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (initialIndustry && INDUSTRIES.some((i) => i.id === initialIndustry)) {
      setSelectedId(initialIndustry);
    }
  }, [initialIndustry]);

  const activeIndustry = INDUSTRIES.find((i) => i.id === selectedId) ?? INDUSTRIES[0];
  const ActiveIcon = INDUSTRY_ICONS[activeIndustry.id] ?? Briefcase;

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.industry-tile', {
        y: 36,
        rotateX: 8,
        opacity: 0,
        duration: 0.72,
        stagger: 0.07,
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
      className="scroll-mt-28 bg-white text-[#011E25] py-24 sm:py-32 border-b border-[#DCE8E4]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl pb-12">
          <p className="text-xs font-medium text-[#02998D] mb-3">07. Industries We Serve</p>
          <ScrollRevealText
            id="industries-heading"
            as="h2"
            mode="reveal"
            reducedMotion={reducedMotion}
            text="Websites and marketing built for how your customers actually choose you."
            className="font-[Sora] text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#011E25]"
          />
        </div>

        {/* 8-Tile Interactive 3D Icon Sector Grid */}
        <div
          role="tablist"
          aria-label="Industries BrightPeak serves"
          className="industries-tile-grid scroll-3d-wrap grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {INDUSTRIES.map((industry, idx) => {
            const IconComp = INDUSTRY_ICONS[industry.id] ?? Briefcase;
            const isSelected = industry.id === activeIndustry.id;

            return (
              <button
                key={industry.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(industry.id)}
                className={`industry-tile group rounded-2xl p-[1.25px] text-left transition-all duration-200 ease-peak hover:-translate-y-0.5 cursor-pointer ${
                  isSelected
                    ? 'glass-btn-rim-teal shadow-[0_14px_34px_rgba(2,153,141,0.28)]'
                    : 'glass-btn-rim-light shadow-[0_6px_20px_rgba(1,30,37,0.05)]'
                }`}
              >
                <span
                  className={`flex items-center gap-4 h-full w-full rounded-[15px] p-5 transition-colors ${
                    isSelected
                      ? 'glass-btn-surface-teal text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.45)]'
                      : 'glass-btn-surface-light text-[#011E25] shadow-[inset_0_1px_1px_rgba(255,255,255,0.92)]'
                  }`}
                >
                  <AnimatedIcon3D
                    icon={IconComp}
                    theme={isSelected ? 'teal' : 'light'}
                    size="sm"
                    floatDelay={idx * 0.4}
                    reducedMotion={reducedMotion}
                  />
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block font-[Sora] text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-[#B9F5EE]' : 'text-[#02998D]'
                      }`}
                    >
                      0{idx + 1} Sector
                    </span>
                    <span className="mt-0.5 block font-[Sora] text-sm font-semibold leading-snug">
                      {industry.name}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Full-Width Split Architectural Brief Panel */}
        <div
          role="tabpanel"
          aria-label={activeIndustry.name}
          className="mt-6 rounded-2xl bg-white border border-[#DCE8E4] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4 mb-5">
              <AnimatedIcon3D
                icon={ActiveIcon}
                theme="teal"
                size="md"
                reducedMotion={reducedMotion}
              />
              <div>
                <p className="text-xs font-medium text-[#02998D]">{activeIndustry.name}</p>
                <p className="text-xs text-[#607471] mt-0.5">{activeIndustry.typicalStack}</p>
              </div>
            </div>

            <h3 className="font-[Sora] text-2xl sm:text-3xl font-semibold tracking-tight text-[#011E25]">
              {activeIndustry.headline}
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#607471]">
              {activeIndustry.overview}
            </p>
          </div>

          <div className="lg:col-span-6 lg:border-l lg:border-[#DCE8E4] lg:pl-10">
            <h4 className="font-[Sora] text-xs font-semibold text-[#011E25] mb-4">
              How We Help Your Business Grow
            </h4>
            <ul className="space-y-3 text-sm text-[#011E25]">
              {activeIndustry.solutions.map((solution, i) => (
                <li key={solution} className="flex items-start gap-3">
                  <span className="font-[Sora] text-xs tabular-nums text-[#02998D] font-semibold pt-0.5">
                    0{i + 1}.
                  </span>
                  <span>{solution}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 pt-5 border-t border-[#DCE8E4] flex items-center justify-end">
              <GlassButton tone="teal" onClick={() => onNavigate('#quick-inquiry')}>
                <span>Discuss a {activeIndustry.name.split('&')[0].trim()} Project</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/glass:translate-x-0.5" />
              </GlassButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
