import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Lightbulb,
  TrendingUp,
} from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_PEAK } from '../animations/gsapSetup';
import { INDUSTRIES, type NavTarget } from '../data/siteData';
import type { NavigateOptions } from '../hooks/useRouter';
import { AnimatedIcon3D } from '../components/AnimatedIcon3D';
import { ScrollRevealText } from '../components/ScrollRevealText';
import { TopicSceneIllustration } from '../components/TopicSceneIllustration';
import { INDUSTRY_ICONS } from '../components/sections/IndustriesSection';
import { GlassButton } from '../components/ui/GlassButton';
import { cn } from '../lib/utils';

interface IndustriesPageProps {
  initialIndustry?: string;
  onNavigate: (to: NavTarget, options?: NavigateOptions) => void;
  reducedMotion: boolean;
}

function resolveIndustryId(input?: string): string {
  if (!input) return INDUSTRIES[0].id;
  const match = INDUSTRIES.find(
    (ind) => ind.id === input || ind.name.toLowerCase() === input.toLowerCase()
  );
  return match ? match.id : INDUSTRIES[0].id;
}

export function IndustriesPage({
  initialIndustry,
  onNavigate,
  reducedMotion,
}: IndustriesPageProps) {
  const [selectedId, setSelectedId] = useState<string>(() => resolveIndustryId(initialIndustry));
  const pageRef = useRef<HTMLDivElement | null>(null);
  const detailCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialIndustry) {
      setSelectedId(resolveIndustryId(initialIndustry));
    }
  }, [initialIndustry]);

  const activeIndustry = INDUSTRIES.find((i) => i.id === selectedId) ?? INDUSTRIES[0];
  const ActiveIcon = INDUSTRY_ICONS[activeIndustry.id] ?? Briefcase;

  useGSAP(
    () => {
      if (reducedMotion || !pageRef.current) return;
      gsap.from('.ind-page-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
      });
    },
    { scope: pageRef, dependencies: [reducedMotion, activeIndustry.id] }
  );

  const handleSelectIndustry = (id: string, scrollIntoDetail = false) => {
    setSelectedId(id);
    if (scrollIntoDetail && detailCardRef.current) {
      const top = Math.max(
        0,
        detailCardRef.current.getBoundingClientRect().top + window.scrollY - 104
      );
      window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div ref={pageRef} className="pt-[92px] bg-white text-[#011E25]">
      {/* Top Hero & Mobile-Friendly 8-Industry Selector */}
      <section className="py-12 sm:py-20 bg-[#F2F8F6] border-b border-[#DCE8E4]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            <button
              type="button"
              onClick={() => onNavigate('/', { hash: 'industries' })}
              className="ind-page-reveal inline-flex items-center gap-1.5 text-xs font-semibold text-[#02998D] hover:text-[#011E25] transition-colors mb-4 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Home Sections</span>
            </button>

            <p className="ind-page-reveal text-xs sm:text-sm font-semibold text-[#02998D] mb-3">
              05. Industries We Serve · 8 Specialized Verticals
            </p>

            <ScrollRevealText
              as="h1"
              mode="reveal"
              reducedMotion={reducedMotion}
              text="Tailored websites and customer acquisition systems for 8 core industries."
              className="font-[Sora] text-2xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.15] text-[#011E25]"
            />

            <p className="ind-page-reveal mt-4 text-sm sm:text-base leading-relaxed text-[#526865] max-w-2xl">
              Tap any industry below to inspect the exact customer challenge we solve, our tailored
              website and marketing solution, and the key deliverables included for your business.
            </p>
          </div>

          {/* Responsive 8-Industry Selector Grid (Easy to tap on mobile & desktop) */}
          <div
            role="tablist"
            aria-label="Select an industry"
            className="ind-page-reveal mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5"
          >
            {INDUSTRIES.map((ind, idx) => {
              const IconComp = INDUSTRY_ICONS[ind.id] ?? Briefcase;
              const isSelected = ind.id === activeIndustry.id;
              return (
                <button
                  key={ind.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectIndustry(ind.id, true)}
                  className={cn(
                    'rounded-2xl p-3.5 sm:p-4 text-left transition-all duration-150 cursor-pointer border flex items-center gap-3',
                    isSelected
                      ? 'bg-[#02998D] border-[#02998D] text-white shadow-[0_12px_28px_rgba(2,153,141,0.24)]'
                      : 'bg-white border-[#DCE8E4] text-[#011E25] hover:border-[#02998D]'
                  )}
                >
                  <span
                    className={cn(
                      'inline-flex items-center justify-center w-9 h-9 rounded-xl shrink-0',
                      isSelected ? 'bg-white/18 text-white' : 'bg-[#F2F8F6] text-[#02998D]'
                    )}
                  >
                    <IconComp className="w-4 h-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        'block font-mono text-[10.5px] font-semibold tabular-nums',
                        isSelected ? 'text-[#B9F5EE]' : 'text-[#02998D]'
                      )}
                    >
                      0{idx + 1}.
                    </span>
                    <span className="block font-[Sora] text-xs sm:text-sm font-semibold leading-snug">
                      {ind.name}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Focused Industry Deep-Dive (Mobile-First Readable Layout) */}
      <section ref={detailCardRef} className="py-12 sm:py-20 bg-white border-b border-[#DCE8E4]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="rounded-[24px] sm:rounded-[28px] bg-white border border-[#DCE8E4] shadow-[0_18px_46px_-14px_rgba(1,30,37,0.08)] p-5 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Readable Challenge, Solution & Deliverables */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#DCE8E4]">
                <div className="flex items-start sm:items-center gap-3.5">
                  <AnimatedIcon3D
                    icon={ActiveIcon}
                    theme="teal"
                    size="md"
                    reducedMotion={reducedMotion}
                  />
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#02998D]">
                      INDUSTRY FOCUS · {activeIndustry.name.toUpperCase()}
                    </p>
                    <h2 className="font-[Sora] text-xl sm:text-3xl font-semibold tracking-tight text-[#011E25] mt-1 leading-snug">
                      {activeIndustry.headline}
                    </h2>
                  </div>
                </div>

                <div className="rounded-xl bg-[#F2F8F6] border border-[#DCE8E4] px-3.5 py-2.5 flex items-center gap-2.5 self-start sm:self-auto shrink-0">
                  <TrendingUp className="w-4 h-4 text-[#02998D] shrink-0" />
                  <div>
                    <p className="text-[11px] text-[#526865]">{activeIndustry.liveMetricLabel}</p>
                    <p className="font-mono text-xs sm:text-sm font-semibold text-[#011E25] tabular-nums">
                      {activeIndustry.liveMetricValue}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#354E52]">
                {activeIndustry.overview}
              </p>

              {/* Challenge & Our Solution Cards (Stacked cleanly on mobile, 2-col on tablet+) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#F7FBFA] border border-[#DCE8E4] p-5">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#011E25] mb-2.5">
                    <AlertTriangle className="w-4 h-4 text-[#02998D] shrink-0" />
                    <span>01. THE CHALLENGE</span>
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#526865]">
                    {activeIndustry.challenge}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F2F8F6] border border-[#02998D]/40 p-5">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#02998D] mb-2.5">
                    <Lightbulb className="w-4 h-4 text-[#02998D] shrink-0" />
                    <span>02. OUR SOLUTION</span>
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#011E25] font-medium">
                    {activeIndustry.solution}
                  </p>
                </div>
              </div>

              {/* Key Deliverables */}
              <div className="pt-2">
                <p className="font-mono text-xs font-semibold text-[#02998D] mb-3">
                  03. KEY DELIVERABLES FOR {activeIndustry.name.toUpperCase()}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-[15px] text-[#011E25]">
                  {activeIndustry.solutions.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="rounded-xl bg-white border border-[#DCE8E4] px-4 py-3 flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#02998D] shrink-0 mt-0.5" />
                      <span className="leading-snug font-medium">{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeIndustry.note && (
                <p className="text-xs sm:text-sm leading-relaxed text-[#526865] pt-3 border-t border-[#DCE8E4]">
                  {activeIndustry.note}
                </p>
              )}
            </div>

            {/* Right Column: Visual Preview + Direct Audit CTA */}
            <div className="lg:col-span-5 lg:border-l lg:border-[#DCE8E4] lg:pl-10 flex flex-col justify-between space-y-6">
              <div>
                <p className="font-mono text-xs font-semibold text-[#526865] mb-3">
                  INDUSTRY UI &amp; FUNNEL PREVIEW
                </p>
                <TopicSceneIllustration
                  topicId={activeIndustry.id}
                  caption={activeIndustry.typicalStack}
                />
              </div>

              <div className="rounded-2xl bg-[#F2F8F6] border border-[#DCE8E4] p-5 sm:p-6 space-y-4">
                <div>
                  <p className="font-[Sora] text-base font-semibold text-[#011E25]">
                    Want this system built for your {activeIndustry.name} business?
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#526865] leading-relaxed">
                    Get a custom wireframe and growth audit showing how we can increase your{' '}
                    {activeIndustry.liveMetricLabel.toLowerCase()}.
                  </p>
                </div>

                <GlassButton
                  tone="teal"
                  size="lg"
                  onClick={() => onNavigate('#quick-inquiry')}
                  className="w-full"
                >
                  <span>Get a Free {activeIndustry.name} Website Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </GlassButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
