import { useEffect, useState, type ComponentType } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Briefcase,
  Building2,
  Camera,
  Car,
  CheckCircle2,
  Dumbbell,
  Flower2,
  GraduationCap,
  HeartPulse,
  Lightbulb,
  Plane,
  ShoppingBag,
  Store,
  Trophy,
  UserRound,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { INDUSTRIES, type NavTarget } from '../../data/siteData';
import type { NavigateOptions } from '../../hooks/useRouter';
import { AnimatedIcon3D } from '../AnimatedIcon3D';
import { ScrollRevealText } from '../ScrollRevealText';
import { GlassButton } from '../ui/GlassButton';

type IndustryItem = (typeof INDUSTRIES)[number];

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
  travel: Plane,
  automotive: Car,
  events: Camera,
  gym: Dumbbell,
  'local-shops': Store,
  portfolio: UserRound,
};

export function IndustriesSection({ onNavigate, reducedMotion }: IndustriesSectionProps) {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryItem | null>(null);

  useEffect(() => {
    if (!selectedIndustry) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndustry(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndustry]);

  const ActiveModalIcon = selectedIndustry
    ? INDUSTRY_ICONS[selectedIndustry.id] ?? Briefcase
    : Briefcase;

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="scroll-mt-28 bg-[#F4F8FB] text-[#081A33] py-20 sm:py-28"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Centered Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto pb-12 sm:pb-14">
          <p className="text-sm font-semibold text-[#00B8A9] mb-2.5">
            Industries We Serve
          </p>
          <ScrollRevealText
            id="industries-heading"
            as="h2"
            mode="reveal"
            reducedMotion={reducedMotion}
            text="Tailored Websites & Digital Growth for Your Industry"
            className="font-[Sora] text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.14] text-[#081A33]"
          />
          <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.6] text-[#334155] max-w-3xl">
            Every industry wins customers differently. A real estate buyer looks for project clarity
            and location trust; a clinic patient wants fast appointment booking; a retail shopper
            expects effortless checkout. At Brightpeak, we build custom websites, SEO, and ad
            campaigns engineered specifically around how your customers search, trust, and buy.
          </p>
        </div>

        {/* 14 Industry Verticals — Responsive Grid */}
        <div className="industries-tile-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {INDUSTRIES.map((industry, idx) => {
            const IconComp = INDUSTRY_ICONS[industry.id] ?? Briefcase;

            return (
              <button
                key={industry.id}
                type="button"
                onClick={() => setSelectedIndustry(industry)}
                className="industry-tile group rounded-[22px] bg-white border border-[#D5E2ED] hover:border-[#00B8A9] p-4 sm:p-5 text-left transition-all duration-200 ease-peak hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between gap-4 shadow-[0_8px_24px_-14px_rgba(8,26,51,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B8A9]"
              >
                <div className="space-y-4">
                  {/* Crisp WebP Industry Illustration */}
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#EEF4F8]">
                    {industry.image ? (
                      <img
                        src={industry.image}
                        alt={industry.imageDescription || industry.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-peak group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#E8F0F6]">
                        <AnimatedIcon3D
                          icon={IconComp}
                          theme="teal"
                          size="md"
                          floatDelay={idx * 0.2}
                          reducedMotion={reducedMotion}
                        />
                      </div>
                    )}
                  </div>

                  <div className="px-1 space-y-2">
                    <h3 className="font-[Sora] text-base sm:text-[17px] font-bold text-[#081A33] group-hover:text-[#00B8A9] transition-colors leading-snug">
                      {industry.name}
                    </h3>
                    <p className="text-[16px] text-[#334155] leading-[1.6]">
                      {industry.headline}
                    </p>
                  </div>
                </div>

                <div className="px-1 pt-1 flex items-center justify-between text-xs font-semibold text-[#00B8A9]">
                  <span>View Solution &amp; Deliverables</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Challenge -> Solution -> Deliverables Modal */}
      {selectedIndustry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="industry-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-[#081A33]/60"
            onClick={() => setSelectedIndustry(null)}
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-[760px] max-h-[90svh] overflow-y-auto rounded-[24px] sm:rounded-[28px] bg-white text-[#081A33] p-5 sm:p-9 shadow-[0_30px_80px_rgba(8,26,51,0.28)]">
            <div className="flex items-start justify-between gap-3 sm:gap-4">
              <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                <span className="inline-flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-[#F4F8FB] text-[#00B8A9] shrink-0">
                  <ActiveModalIcon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#00B8A9]">
                    {selectedIndustry.name}
                  </p>
                  <h3
                    id="industry-modal-title"
                    className="mt-1 font-[Sora] text-lg sm:text-2xl font-bold text-[#081A33] leading-snug"
                  >
                    {selectedIndustry.headline}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndustry(null)}
                aria-label="Close industry details"
                className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#F4F8FB] text-[#081A33] hover:bg-[#00B8A9] hover:text-white transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B8A9]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {selectedIndustry.image && (
              <div className="mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#EEF4F8]">
                <img
                  src={selectedIndustry.image}
                  alt={selectedIndustry.imageDescription || selectedIndustry.name}
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            )}

            <p className="mt-5 text-[16px] leading-[1.6] text-[#334155]">
              <span className="font-semibold text-[#081A33]">Who this covers: </span>
              {selectedIndustry.covers ?? selectedIndustry.overview}
            </p>

            {/* The Challenge -> How Brightpeak Helps */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#F4F8FB] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#081A33] mb-2">
                  <AlertTriangle className="w-4 h-4 text-[#00B8A9] shrink-0" aria-hidden="true" />
                  <span>The Challenge</span>
                </div>
                <p className="text-[16px] leading-[1.6] text-[#334155]">
                  {selectedIndustry.challenge}
                </p>
              </div>

              <div className="rounded-2xl bg-[#081A33] text-[#F4F8FB] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#7FE0D6] mb-2">
                  <Lightbulb className="w-4 h-4 text-[#7FE0D6] shrink-0" aria-hidden="true" />
                  <span>How Brightpeak Helps</span>
                </div>
                <p className="text-[16px] leading-[1.6] text-[#E5EEF5]">
                  {selectedIndustry.solution}
                </p>
              </div>
            </div>

            {/* What We Deliver */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-[#00B8A9] mb-3">What We Deliver</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedIndustry.solutions.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="rounded-xl bg-[#F4F8FB] px-4 py-3 flex items-start gap-2.5 text-sm text-[#081A33]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#00B8A9] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-snug font-medium">{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <GlassButton
                tone="teal"
                onClick={() => {
                  const id = selectedIndustry.id;
                  setSelectedIndustry(null);
                  onNavigate('/industries', { industry: id });
                }}
              >
                <span>Open Full Industry Page</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </GlassButton>

              <button
                type="button"
                onClick={() => {
                  setSelectedIndustry(null);
                  onNavigate('#quick-inquiry');
                }}
                className="text-sm font-semibold text-[#081A33] hover:text-[#00B8A9] transition-colors px-3 py-2 cursor-pointer"
              >
                Request a Free Audit
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
