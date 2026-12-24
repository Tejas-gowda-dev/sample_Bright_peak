import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { NavTarget, RoutePath } from '../../data/siteData';
import { GlassButton } from '../ui/GlassButton';
import { cn } from '../../lib/utils';

export interface WorkStageSlide {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  outputLabel: string;
  image: string;
  imageAlt: string;
}

export const BRIGHTPEAK_WORK_STAGES: WorkStageSlide[] = [
  {
    step: '01',
    title: 'Discovery',
    subtitle: 'Strategy & Conversion Audit',
    description:
      'We audit your business goals, target buyers, and local competitors—mapping a clear wireframe blueprint before writing a single line of code.',
    outputLabel: 'Wireframe blueprint',
    image: '/assets/images/studio_architecture_1796412667790.webp',
    imageAlt: 'BrightPeak architectural studio space representing discovery and strategy alignment',
  },
  {
    step: '02',
    title: 'Design',
    subtitle: 'UI/UX & Content Structure',
    description:
      'We design mobile-first Figma layouts paired with clear, trust-building copy and one-tap WhatsApp and phone call actions.',
    outputLabel: 'Figma UI system',
    image: '/assets/images/preview_design_system_1796412670736.webp',
    imageAlt: 'Design system grid and typography specimens',
  },
  {
    step: '03',
    title: 'Build',
    subtitle: 'Speed & Technical SEO Setup',
    description:
      'We build fast, responsive websites with 95+ PageSpeed optimization, on-page SEO tags, Schema.org markup, and full source code ownership.',
    outputLabel: 'Production web build',
    image: '/assets/images/preview_web_platform_1796412668442.webp',
    imageAlt: 'Minimalist studio workstation displaying a fast web architecture interface',
  },
  {
    step: '04',
    title: 'Launch',
    subtitle: 'Ads, Hosting & Ongoing Support',
    description:
      'We deploy on secure cloud hosting with SSL, launch targeted Google and Meta ad campaigns, and keep your site backed up and updated.',
    outputLabel: 'Live leads & support',
    image: '/assets/images/preview_spatial_3d_1796412668867.webp',
    imageAlt: 'Visual representation of live search visibility and ongoing growth',
  },
];

interface Hero40Props {
  id?: string;
  eyebrow?: string;
  heading?: string;
  headingLevel?: 'h1' | 'h2';
  description?: string;
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
  secondaryCtaRoute?: RoutePath;
  stages?: WorkStageSlide[];
  onNavigate: (to: NavTarget, options?: { service?: string }) => void;
  reducedMotion?: boolean;
  className?: string;
}

/**
 * Split hero featuring an interactive 4-stage photo accordion adapted to BrightPeak's
 * design tokens (#F2F8F6, #011E25, #02998D, #38D3C4) and four-stage methodology.
 */
export function Hero40({
  id,
  eyebrow = 'How BrightPeak Works',
  heading = 'Discovery. Design. Build. Launch',
  headingLevel = 'h2',
  description = 'From initial wireframe strategy to high-speed launch, SEO setup, Google and Meta ads, and ongoing hosting support—everything stays connected under one accountable team.',
  primaryCtaLabel = 'Book a Call',
  secondaryCtaLabel = 'Explore Services',
  secondaryCtaRoute = '/services',
  stages = BRIGHTPEAK_WORK_STAGES,
  onNavigate,
  reducedMotion = false,
  className,
}: Hero40Props) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const HeadingTag = headingLevel;

  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-heading` : undefined}
      className={cn(
        'sage-mint-gradient text-[#011E25] py-20 sm:py-28 border-b border-[#8BC5B9]/40',
        className
      )}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Split: Editorial Copy, CTAs & Synchronized Stage Pills */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="inline-flex flex-col items-start">
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#02998D]">
                {eyebrow}
              </span>
              <span className="mt-2 h-[2px] w-10 bg-[#02998D]" aria-hidden="true" />
            </div>

            <HeadingTag
              id={id ? `${id}-heading` : undefined}
              className={cn(
                'mt-5 font-[Sora] font-semibold tracking-[-0.03em] leading-[1.08] text-[#011E25]',
                headingLevel === 'h1' ? 'text-4xl sm:text-5xl' : 'text-3xl sm:text-[2.65rem]'
              )}
            >
              {heading}
            </HeadingTag>

            <p className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#607471] max-w-xl">
              {description}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <GlassButton
                tone="teal"
                onClick={() => onNavigate('/book-a-call')}
                className="w-full sm:w-auto"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/glass:translate-x-0.5" />
              </GlassButton>

              <GlassButton
                tone="light"
                onClick={() => onNavigate(secondaryCtaRoute)}
                className="w-full sm:w-auto"
              >
                <span>{secondaryCtaLabel}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-[#02998D]" />
              </GlassButton>
            </div>

            {/* Quick Stage Switcher Synced With Photo Accordion */}
            <div className="mt-10 pt-6 border-t border-[#DCE8E4] w-full">
              <p className="font-[Sora] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#607471] mb-3">
                Select a work stage
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5">
                {stages.map((stage, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-pressed={isActive}
                      className={cn(
                        'group/glass inline-flex rounded-full p-[1.25px] text-left transition-transform duration-200 ease-peak hover:-translate-y-0.5 cursor-pointer',
                        isActive
                          ? 'glass-btn-rim-teal shadow-[0_8px_22px_rgba(2,153,141,0.28)]'
                          : 'glass-btn-rim-light shadow-[0_6px_18px_rgba(1,30,37,0.06)]'
                      )}
                    >
                      <span
                        className={cn(
                          'w-full min-h-[40px] px-3.5 py-2 rounded-full flex items-center gap-2 transition-colors',
                          isActive
                            ? 'glass-btn-surface-teal text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.46)]'
                            : 'glass-btn-surface-light text-[#011E25] group-hover/glass:text-[#02998D] shadow-[inset_0_1px_1px_rgba(255,255,255,0.92)]'
                        )}
                      >
                        <span
                          className={cn(
                            'font-[Sora] text-xs font-semibold tabular-nums',
                            isActive ? 'text-[#B9F5EE]' : 'text-[#02998D]'
                          )}
                        >
                          {stage.step}
                        </span>
                        <span className="font-[Sora] text-xs sm:text-[13px] font-medium truncate">
                          {stage.title}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Split: Interactive 4-Stage Photo Accordion */}
          <div className="lg:col-span-7">
            <div
              role="region"
              aria-label="Four work stages photo accordion"
              className="flex flex-col md:flex-row gap-3 md:h-[500px] lg:h-[530px]"
            >
              {stages.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    aria-label={`Stage ${stage.step}: ${stage.title} — ${stage.subtitle}`}
                    className={cn(
                      'group relative overflow-hidden rounded-[22px] border text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#02998D]',
                      reducedMotion
                        ? ''
                        : 'transition-[flex-grow,height,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
                      isActive
                        ? 'min-h-[320px] h-auto md:h-full md:flex-[3.4] border-[#02998D] shadow-[0_20px_48px_rgba(1,30,37,0.16)]'
                        : 'min-h-[68px] h-auto md:h-full md:flex-[0.85] border-[#DCE8E4] hover:border-[#02998D]/70'
                    )}
                  >
                    {/* Background Photograph */}
                    <img
                      src={stage.image}
                      alt={stage.imageAlt}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className={cn(
                        'absolute inset-0 w-full h-full object-cover',
                        reducedMotion
                          ? ''
                          : 'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
                        isActive ? 'scale-100' : 'scale-108 group-hover:scale-104'
                      )}
                    />

                    {/* Deep Midnight-Teal Readability Scrim */}
                    <div
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-0 transition-opacity duration-500',
                        isActive
                          ? 'bg-gradient-to-t from-[#011E25]/95 via-[#011E25]/45 to-[#011E25]/15'
                          : 'bg-gradient-to-t from-[#011E25]/90 via-[#011E25]/60 to-[#011E25]/45 group-hover:from-[#011E25]/85'
                      )}
                    />

                    {/* Subtle Top Accent Bar on Active Panel */}
                    <div
                      aria-hidden="true"
                      className={cn(
                        'absolute top-0 left-0 right-0 h-[3px] bg-[#02998D] transition-opacity duration-300',
                        isActive ? 'opacity-100' : 'opacity-0'
                      )}
                    />

                    {/* Panel Content Layer */}
                    <div
                      className={cn(
                        'relative z-10 h-full w-full flex flex-col justify-between gap-4',
                        isActive ? 'p-5 sm:p-6' : 'px-4 py-3.5 md:p-5 sm:md:p-6'
                      )}
                    >
                      {/* Top Step Indicator */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={cn(
                            'inline-flex items-center justify-center w-9 h-9 rounded-full font-[Sora] text-xs font-semibold tabular-nums border backdrop-blur-xs transition-colors shrink-0',
                            isActive
                              ? 'bg-[#02998D] border-[#38D3C4]/50 text-white'
                              : 'bg-[#011E25]/70 border-white/20 text-[#38D3C4]'
                          )}
                        >
                          {stage.step}
                        </span>

                        {isActive && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#011E25]/75 border border-white/15 text-[11px] font-medium text-[#38D3C4] backdrop-blur-xs">
                            {stage.outputLabel}
                          </span>
                        )}

                        {!isActive && (
                          <span className="md:hidden font-[Sora] text-sm font-semibold text-white">
                            {stage.title}
                          </span>
                        )}
                      </div>

                      {/* Bottom Content: Vertical Label when Collapsed on Desktop, Full Details when Active */}
                      <div className="min-w-0">
                        {!isActive ? (
                          <div className="hidden md:flex items-end justify-center pb-1">
                            <span className="font-[Sora] text-sm font-semibold tracking-[0.06em] uppercase text-white/90 [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
                              {stage.title}
                            </span>
                          </div>
                        ) : (
                          <div
                            key={stage.step}
                            className={cn(
                              'max-w-md',
                              !reducedMotion && 'animate-[heroStageFade_320ms_cubic-bezier(0.16,1,0.3,1)]'
                            )}
                          >
                            <p className="font-[Sora] text-[11px] font-semibold tracking-[0.16em] uppercase text-[#38D3C4]">
                              Stage {stage.step} · {stage.subtitle}
                            </p>
                            <h3 className="mt-1.5 font-[Sora] text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.02em] text-white">
                              {stage.title}
                            </h3>
                            <p className="mt-2.5 text-[13.5px] sm:text-sm leading-relaxed text-[#D2E2DF]">
                              {stage.description}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
