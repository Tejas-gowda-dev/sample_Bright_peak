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
  const detailCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialIndustry) {
      setSelectedId(resolveIndustryId(initialIndustry));
    }
  }, [initialIndustry]);

  const activeIndustry = INDUSTRIES.find((i) => i.id === selectedId) ?? INDUSTRIES[0];
  const ActiveIcon = INDUSTRY_ICONS[activeIndustry.id] ?? Briefcase;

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
    <div className="pt-[92px] sage-mint-gradient text-[#011E25]">
      {/* Top Hero & Mobile-Friendly 14-Industry Selector */}
      <section className="py-12 sm:py-20 sage-mint-gradient">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            <button
              type="button"
              onClick={() => onNavigate('/', { hash: 'industries' })}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#02998D] hover:text-[#011E25] transition-colors mb-4 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Home Sections</span>
            </button>

            <p className="font-[Sora] text-sm font-semibold text-[#02998D] mb-2">
              Industries We Serve
            </p>

            <ScrollRevealText
              as="h1"
              mode="reveal"
              reducedMotion={reducedMotion}
              text="Tailored Websites & Digital Growth for Your Industry"
              className="font-[Sora] text-2xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.15] text-[#011E25]"
            />

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#526865] max-w-3xl">
              Every industry wins customers differently. A real estate buyer looks for project
              clarity and location trust; a clinic patient wants fast appointment booking; a retail
              shopper expects effortless checkout. At Brightpeak, we build custom websites, SEO, and
              ad campaigns engineered specifically around how your customers search, trust, and buy.
            </p>
          </div>

          {/* Responsive 14-Industry Selector Grid */}
          <div
            role="tablist"
            aria-label="Select an industry"
            className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-3.5"
          >
            {INDUSTRIES.map((ind) => {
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
                      isSelected ? 'bg-[#017D75] text-white' : 'bg-[#F2F8F6] text-[#02998D]'
                    )}
                  >
                    <IconComp className="w-4 h-4" />
                  </span>
                  <span className="min-w-0 flex-1 font-[Sora] text-xs sm:text-sm font-semibold leading-snug">
                    {ind.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Focused Industry Deep-Dive */}
      <section ref={detailCardRef} className="py-12 sm:py-20 sage-mint-gradient">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="rounded-[24px] sm:rounded-[28px] bg-white border border-[#DCE8E4] shadow-[0_18px_46px_-14px_rgba(1,30,37,0.08)] p-5 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Challenge, Solution & Deliverables */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5">
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <AnimatedIcon3D
                    icon={ActiveIcon}
                    theme="teal"
                    size="md"
                    reducedMotion={reducedMotion}
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#02998D]">{activeIndustry.name}</p>
                    <h2 className="font-[Sora] text-xl sm:text-3xl font-semibold text-[#011E25] mt-1 leading-snug">
                      {activeIndustry.headline}
                    </h2>
                  </div>
                </div>

                <div className="rounded-xl bg-[#F2F8F6] px-3.5 py-2.5 flex items-center gap-2.5 self-start sm:self-auto shrink-0">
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
                <span className="font-semibold text-[#011E25]">Who this covers: </span>
                {activeIndustry.covers ?? activeIndustry.overview}
              </p>

              {/* Challenge & How Brightpeak Helps Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#F7FBFA] p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#011E25] mb-2.5">
                    <AlertTriangle className="w-4 h-4 text-[#02998D] shrink-0" />
                    <span>The Challenge</span>
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#526865]">
                    {activeIndustry.challenge}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F2F8F6] p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#02998D] mb-2.5">
                    <Lightbulb className="w-4 h-4 text-[#02998D] shrink-0" />
                    <span>How Brightpeak Helps</span>
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#011E25] font-medium">
                    {activeIndustry.solution}
                  </p>
                </div>
              </div>

              {/* What We Deliver */}
              <div className="pt-2">
                <p className="text-xs font-semibold text-[#02998D] mb-3">
                  What We Deliver
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-[15px] text-[#011E25]">
                  {activeIndustry.solutions.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="rounded-xl bg-[#F7FBFA] px-4 py-3 flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#02998D] shrink-0 mt-0.5" />
                      <span className="leading-snug font-medium">{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeIndustry.note && (
                <p className="text-xs sm:text-sm leading-relaxed text-[#526865] pt-3">
                  {activeIndustry.note}
                </p>
              )}
            </div>

            {/* Right Column: Visual Preview + Direct Audit CTA */}
            <div className="lg:col-span-5 lg:pl-6 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#526865] mb-3">
                  Industry website and funnel preview
                </p>
                {activeIndustry.image ? (
                  <figure>
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-[#F2F7F6]">
                      <img
                        src={activeIndustry.image}
                        alt={activeIndustry.imageDescription || activeIndustry.name}
                        decoding="async"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-center text-xs text-[#607471]">
                      {activeIndustry.typicalStack}
                    </figcaption>
                  </figure>
                ) : (
                  <TopicSceneIllustration
                    topicId={activeIndustry.id}
                    caption={activeIndustry.typicalStack}
                  />
                )}
              </div>

              <div className="rounded-2xl bg-[#F2F8F6] p-5 sm:p-6 space-y-4">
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
                  <span>Get a Free Audit</span>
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
