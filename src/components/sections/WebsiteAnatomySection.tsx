import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  Grid,
  LayoutPanelTop,
  MonitorSmartphone,
  Sparkles,
} from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from '../../animations/gsapSetup';
import type { NavTarget } from '../../data/siteData';
import { ScrollRevealText } from '../ScrollRevealText';
import { GlassButton } from '../ui/GlassButton';

interface WebsiteAnatomySectionProps {
  onNavigate: (to: NavTarget, options?: { service?: string }) => void;
  reducedMotion: boolean;
}

interface StoryBeat {
  id: string;
  step: string;
  label: string;
  copy: string;
  canvasStatus: string;
}

const STORY_BEATS: StoryBeat[] = [
  {
    id: 'empty-grid',
    step: '01',
    label: 'The Empty Grid',
    copy: 'A website that wins starts as an empty grid and one simple question: what does a visitor need to find?',
    canvasStatus: '01 / 05 · Blueprint Grid',
  },
  {
    id: 'one-job',
    step: '02',
    label: 'One Job Per Section',
    copy: 'Your message, your proof, your services, and one clear way to reach you. Then every section gets one job.',
    canvasStatus: '02 / 05 · Structural Architecture',
  },
  {
    id: 'three-seconds',
    step: '03',
    label: 'Three-Second Clarity',
    copy: 'Words a stranger understands in three seconds, placed exactly where the eye goes next.',
    canvasStatus: '03 / 05 · Visual Scan Path',
  },
  {
    id: 'obvious-move',
    step: '04',
    label: 'The Obvious Move',
    copy: 'Each section moves people one step closer to you until getting in touch feels like the obvious move.',
    canvasStatus: '04 / 05 · Conversion Flow',
  },
  {
    id: 'fast-and-live',
    step: '05',
    label: 'Styled, Fast & Live',
    copy: "Only then does it get its look, fast on every screen and ready to go live. That's how a website turns visitors into clients.",
    canvasStatus: '05 / 05 · Production Ready',
  },
];

export function WebsiteAnatomySection({
  onNavigate,
  reducedMotion,
}: WebsiteAnatomySectionProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const manualLockUntilRef = useRef<number>(0);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      const stepEls = sectionRef.current.querySelectorAll<HTMLElement>('.anatomy-beat-card');
      stepEls.forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 62%',
          end: 'bottom 42%',
          onEnter: () => {
            if (Date.now() > manualLockUntilRef.current) {
              setActiveStep(idx);
            }
          },
          onEnterBack: () => {
            if (Date.now() > manualLockUntilRef.current) {
              setActiveStep(idx);
            }
          },
        });
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const handleSelectStep = (idx: number) => {
    manualLockUntilRef.current = Date.now() + 900;
    setActiveStep(idx);
  };

  const isStructured = activeStep >= 1;
  const hasClarityCopy = activeStep >= 2;
  const hasConversionFlow = activeStep >= 3;
  const isStyledLive = activeStep >= 4;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="website-anatomy-heading"
      className="py-20 sm:py-28 bg-white text-[#011E25] border-b border-[#DCE8E4]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Intro Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex flex-col items-start">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#02998D]">
              HOW A WEBSITE WINS
            </span>
            <span className="mt-2 h-[2px] w-10 bg-[#02998D]" aria-hidden="true" />
          </div>
          <ScrollRevealText
            as="h2"
            id="website-anatomy-heading"
            mode="reveal"
            reducedMotion={reducedMotion}
            text="From an empty grid to a website that turns visitors into clients."
            className="mt-5 font-[Sora] text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#011E25]"
          />
        </div>

        {/* 2-Column Interactive Blueprint Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Verbatim Narrative Beats */}
          <div className="lg:col-span-5 space-y-3.5">
            {STORY_BEATS.map((beat, idx) => {
              const isActive = activeStep === idx;
              const isPassed = idx < activeStep;
              return (
                <button
                  key={beat.id}
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  aria-pressed={isActive}
                  className={`anatomy-beat-card w-full text-left rounded-2xl border p-5 sm:p-6 transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-white border-[#02998D] ring-1 ring-[#02998D]/20 shadow-[0_12px_32px_rgba(1,30,37,0.07)]'
                      : 'bg-white/60 border-[#DCE8E4] hover:bg-white hover:border-[#02998D]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    <span className="inline-flex items-center gap-2.5">
                      <span
                        className={`inline-flex items-center justify-center w-7 h-7 rounded-full font-[Sora] text-[11px] font-semibold tabular-nums transition-colors ${
                          isActive
                            ? 'bg-[#02998D] text-white'
                            : isPassed
                            ? 'bg-[#011E25] text-[#38D3C4]'
                            : 'bg-[#E6F1EE] text-[#011E25]'
                        }`}
                      >
                        {beat.step}
                      </span>
                      <span
                        className={`font-[Sora] text-xs font-semibold uppercase tracking-[0.12em] ${
                          isActive ? 'text-[#02998D]' : 'text-[#607471]'
                        }`}
                      >
                        {beat.label}
                      </span>
                    </span>
                    {isPassed && (
                      <Check className="w-4 h-4 text-[#02998D] shrink-0" aria-hidden="true" />
                    )}
                  </div>

                  <p
                    className={`text-[15px] sm:text-[15.5px] leading-[1.65] transition-colors ${
                      isActive ? 'text-[#011E25] font-medium' : 'text-[#607471]'
                    }`}
                  >
                    {beat.copy}
                  </p>
                </button>
              );
            })}

            {/* Step Controls + Direct CTA */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2.5">
                <GlassButton
                  tone="light"
                  size="sm"
                  onClick={() => handleSelectStep((activeStep + STORY_BEATS.length - 1) % STORY_BEATS.length)}
                >
                  Previous
                </GlassButton>
                <GlassButton
                  tone="teal"
                  size="sm"
                  onClick={() => handleSelectStep((activeStep + 1) % STORY_BEATS.length)}
                >
                  Next step
                </GlassButton>
              </div>

              <button
                type="button"
                onClick={() =>
                  onNavigate('#quick-inquiry', { service: 'Web Design & Web Development' })
                }
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#02998D] hover:text-[#011E25] transition-colors cursor-pointer"
              >
                <span>Build yours with BrightPeak</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Live Morphing Website Blueprint -> Production Site Canvas */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div className="relative">
              {/* Primary Browser Canvas */}
              <div
                className={`rounded-[22px] border overflow-hidden transition-all duration-500 ${
                  isStyledLive
                    ? 'bg-white border-[#011E25]/20 shadow-[0_24px_64px_rgba(1,30,37,0.14)]'
                    : 'bg-white border-[#DCE8E4] shadow-[0_14px_40px_rgba(1,30,37,0.06)]'
                }`}
              >
                {/* Browser Top Bar */}
                <div
                  className={`px-4 sm:px-5 py-3 border-b flex flex-wrap items-center justify-between gap-2 sm:gap-3 transition-colors duration-500 ${
                    isStyledLive
                      ? 'bg-[#011E25] border-[#123640] text-[#F2F8F6]'
                      : 'bg-[#F2F8F6] border-[#DCE8E4] text-[#011E25]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        isStyledLive ? 'bg-[#38D3C4]' : 'bg-[#C6DBD5]'
                      }`}
                    />
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        isStyledLive ? 'bg-[#02998D]' : 'bg-[#C6DBD5]'
                      }`}
                    />
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        isStyledLive ? 'bg-[#1D4E59]' : 'bg-[#C6DBD5]'
                      }`}
                    />
                  </div>

                  <div
                    className={`hidden sm:flex items-center gap-2 px-3 py-1 rounded-md text-[11px] font-medium border transition-colors duration-500 ${
                      isStyledLive
                        ? 'bg-[#062831] border-[#123640] text-[#B8CCC9]'
                        : 'bg-white border-[#DCE8E4] text-[#607471]'
                    }`}
                  >
                    <span>{isStyledLive ? 'https://yourbusiness.com · Live' : 'wireframe://grid-blueprint'}</span>
                  </div>

                  <span
                    className={`font-[Sora] text-[11px] font-semibold tabular-nums whitespace-nowrap ${
                      isStyledLive ? 'text-[#38D3C4]' : 'text-[#02998D]'
                    }`}
                  >
                    {STORY_BEATS[activeStep].canvasStatus}
                  </span>
                </div>

                {/* Morphing Viewport Body */}
                <div
                  className="relative p-4 sm:p-7 transition-all duration-500 min-h-[420px] sm:min-h-[465px]"
                  style={{
                    backgroundImage: isStyledLive
                      ? 'none'
                      : 'linear-gradient(to right, rgba(2,153,141,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(2,153,141,0.08) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                    backgroundColor: isStyledLive ? '#F2F8F6' : '#FAFDFC',
                  }}
                >
                  {/* Stage 0 Focal Question Banner */}
                  {!isStructured && (
                    <div className="mb-5 rounded-xl bg-white/95 border border-dashed border-[#02998D] px-4 py-3.5 flex items-center gap-3 shadow-sm">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#F2F8F6] text-[#02998D] shrink-0">
                        <Grid className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="font-[Sora] text-xs font-semibold text-[#02998D] uppercase tracking-[0.12em]">
                          Starting Question
                        </p>
                        <p className="text-sm font-medium text-[#011E25]">
                          What does a visitor need to find?
                        </p>
                      </div>
                    </div>
                  )}

                  {/* 4 Structured Website Zones */}
                  <div className="space-y-3.5 relative">
                    {/* ZONE 1: YOUR MESSAGE */}
                    <div
                      className={`rounded-xl p-4 sm:p-5 transition-all duration-500 ${
                        isStyledLive
                          ? 'bg-[#011E25] text-[#F2F8F6] border border-[#123640]'
                          : isStructured
                          ? 'bg-white border border-[#02998D]/45 shadow-sm'
                          : 'bg-white/60 border border-dashed border-[#B8CFC9]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center gap-2">
                          {hasClarityCopy && (
                            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#02998D] text-white text-[10px] font-bold">
                              1
                            </span>
                          )}
                          <span
                            className={`font-[Sora] text-[10.5px] font-semibold tracking-[0.16em] uppercase ${
                              isStyledLive ? 'text-[#38D3C4]' : 'text-[#02998D]'
                            }`}
                          >
                            01 · Your Message
                          </span>
                        </span>
                        <span
                          className={`text-[10.5px] font-medium ${
                            isStyledLive ? 'text-[#9EB5B2]' : 'text-[#607471]'
                          }`}
                        >
                          {hasClarityCopy ? 'Understood in 3 seconds' : 'Job: Immediate clarity'}
                        </span>
                      </div>

                      {hasClarityCopy ? (
                        <div>
                          <p
                            className={`font-[Sora] text-base sm:text-lg font-semibold leading-snug ${
                              isStyledLive ? 'text-white' : 'text-[#011E25]'
                            }`}
                          >
                            Clear value in plain words—what you do, who it helps, and why it matters.
                          </p>
                          {isStyledLive && (
                            <div className="mt-3 flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#02998D] text-white text-xs font-semibold">
                                <span>Book Exploration Call</span>
                                <ArrowRight className="w-3 h-3" />
                              </span>
                              <span className="inline-flex items-center px-3 py-1.5 rounded-lg border border-[#1A4652] text-[#C8DBD8] text-xs">
                                View Services
                              </span>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-2 pt-1">
                          <div className="h-3.5 w-3/4 rounded bg-[#DCE8E4]" />
                          <div className="h-2.5 w-1/2 rounded bg-[#E8F2EF]" />
                        </div>
                      )}
                    </div>

                    {/* Visual Flow Connector */}
                    {hasConversionFlow && (
                      <div className="flex justify-center -my-1.5 relative z-10" aria-hidden="true">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#02998D] text-white shadow-sm">
                          <ArrowDown className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    )}

                    {/* ZONE 2: YOUR PROOF */}
                    <div
                      className={`rounded-xl p-4 transition-all duration-500 ${
                        isStyledLive
                          ? 'bg-white border border-[#DCE8E4]'
                          : isStructured
                          ? 'bg-white border border-[#02998D]/40 shadow-sm'
                          : 'bg-white/60 border border-dashed border-[#B8CFC9]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center gap-2">
                          {hasClarityCopy && (
                            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#02998D] text-white text-[10px] font-bold">
                              2
                            </span>
                          )}
                          <span className="font-[Sora] text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#02998D]">
                            02 · Your Proof
                          </span>
                        </span>
                        <span className="text-[10.5px] font-medium text-[#607471]">
                          Job: Build trust fast
                        </span>
                      </div>

                      {hasClarityCopy ? (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {['Real Outcomes', 'Clear Process', 'Clean Delivery'].map((item) => (
                            <div
                              key={item}
                              className={`rounded-lg px-2.5 py-2 text-[11.5px] font-medium flex items-center gap-1.5 ${
                                isStyledLive
                                  ? 'bg-[#F2F8F6] text-[#011E25] border border-[#DCE8E4]'
                                  : 'bg-[#F2F8F6]/70 text-[#011E25]'
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#02998D] shrink-0" />
                              <span className="truncate">{item}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                          <div className="h-7 rounded bg-[#E8F2EF]" />
                          <div className="h-7 rounded bg-[#E8F2EF]" />
                          <div className="h-7 rounded bg-[#E8F2EF]" />
                        </div>
                      )}
                    </div>

                    {hasConversionFlow && (
                      <div className="flex justify-center -my-1.5 relative z-10" aria-hidden="true">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#02998D] text-white shadow-sm">
                          <ArrowDown className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    )}

                    {/* ZONE 3: YOUR SERVICES */}
                    <div
                      className={`rounded-xl p-4 transition-all duration-500 ${
                        isStyledLive
                          ? 'bg-white border border-[#DCE8E4]'
                          : isStructured
                          ? 'bg-white border border-[#02998D]/40 shadow-sm'
                          : 'bg-white/60 border border-dashed border-[#B8CFC9]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center gap-2">
                          {hasClarityCopy && (
                            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#02998D] text-white text-[10px] font-bold">
                              3
                            </span>
                          )}
                          <span className="font-[Sora] text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#02998D]">
                            03 · Your Services
                          </span>
                        </span>
                        <span className="text-[10.5px] font-medium text-[#607471]">
                          Job: Match their exact need
                        </span>
                      </div>

                      {hasClarityCopy ? (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {['Business Websites', 'E-Commerce', 'Web Apps'].map((svc) => (
                            <div
                              key={svc}
                              className={`rounded-lg px-2.5 py-2.5 border text-left transition-colors ${
                                isStyledLive
                                  ? 'bg-[#F2F8F6] border-[#DCE8E4]'
                                  : 'bg-white border-[#DCE8E4]'
                              }`}
                            >
                              <LayoutPanelTop className="w-3.5 h-3.5 text-[#02998D] mb-1.5" />
                              <p className="font-[Sora] text-[11px] sm:text-xs font-semibold text-[#011E25] leading-tight">
                                {svc}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                          <div className="h-12 rounded bg-[#E8F2EF]" />
                          <div className="h-12 rounded bg-[#E8F2EF]" />
                          <div className="h-12 rounded bg-[#E8F2EF]" />
                        </div>
                      )}
                    </div>

                    {hasConversionFlow && (
                      <div className="flex justify-center -my-1.5 relative z-10" aria-hidden="true">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#02998D] text-white shadow-sm">
                          <ArrowDown className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    )}

                    {/* ZONE 4: ONE CLEAR WAY TO REACH YOU */}
                    <div
                      className={`rounded-xl p-4 sm:p-5 transition-all duration-500 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        hasConversionFlow
                          ? 'bg-[#011E25] text-[#F2F8F6] border border-[#02998D] shadow-[0_12px_28px_rgba(2,153,141,0.18)]'
                          : isStructured
                          ? 'bg-white border border-[#02998D]/40 shadow-sm'
                          : 'bg-white/60 border border-dashed border-[#B8CFC9]'
                      }`}
                    >
                      <div>
                        <span className="inline-flex items-center gap-2">
                          {hasClarityCopy && (
                            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#02998D] text-white text-[10px] font-bold">
                              4
                            </span>
                          )}
                          <span
                            className={`font-[Sora] text-[10.5px] font-semibold tracking-[0.16em] uppercase ${
                              hasConversionFlow ? 'text-[#38D3C4]' : 'text-[#02998D]'
                            }`}
                          >
                            04 · One Clear Way to Reach You
                          </span>
                        </span>
                        <p
                          className={`mt-1 text-xs sm:text-[13px] ${
                            hasConversionFlow ? 'text-[#C8DBD8]' : 'text-[#607471]'
                          }`}
                        >
                          {hasClarityCopy
                            ? 'Getting in touch feels like the obvious next move.'
                            : 'Job: Frictionless next step'}
                        </p>
                      </div>

                      <GlassButton
                        tone={hasConversionFlow ? 'teal' : 'light'}
                        size="sm"
                        onClick={() =>
                          onNavigate('#quick-inquiry', { service: 'Web Design & Web Development' })
                        }
                      >
                        <span>Book a Free Call</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/glass:translate-x-0.5" />
                      </GlassButton>
                    </div>
                  </div>
                </div>

                {/* Bottom Live Readiness Bar */}
                <div
                  className={`px-5 py-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs transition-colors duration-500 ${
                    isStyledLive
                      ? 'bg-white border-[#DCE8E4] text-[#011E25]'
                      : 'bg-[#F2F8F6] border-[#DCE8E4] text-[#607471]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 font-medium">
                    {isStyledLive ? (
                      <Sparkles className="w-3.5 h-3.5 text-[#02998D]" />
                    ) : (
                      <MonitorSmartphone className="w-3.5 h-3.5 text-[#02998D]" />
                    )}
                    <span>
                      {isStyledLive
                        ? 'Fast on every screen · Ready to go live'
                        : 'Click any step or scroll to watch the site take shape'}
                    </span>
                  </span>
                  <span className="font-[Sora] text-[11px] font-semibold text-[#02998D]">
                    Desktop + Mobile
                  </span>
                </div>
              </div>

              {/* Floating Companion Mobile Screen Preview in Stage 5 */}
              <div
                aria-hidden={!isStyledLive}
                className={`hidden sm:block absolute -right-4 -bottom-5 w-[142px] rounded-[20px] border-2 border-[#011E25] bg-[#011E25] p-1.5 shadow-[0_18px_40px_rgba(1,30,37,0.28)] transition-all duration-500 ${
                  isStyledLive
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-6 scale-95 pointer-events-none'
                }`}
              >
                <div className="rounded-[14px] bg-[#F2F8F6] overflow-hidden">
                  <div className="bg-[#011E25] px-3 py-3 text-white">
                    <div className="w-8 h-1 rounded-full bg-[#1C4854] mx-auto mb-2.5" />
                    <p className="font-[Sora] text-[9px] font-semibold text-[#38D3C4] uppercase tracking-wider">
                      Mobile Ready
                    </p>
                    <p className="mt-1 font-[Sora] text-[11px] font-semibold leading-tight">
                      Clear message in 3s.
                    </p>
                  </div>
                  <div className="p-2.5 space-y-1.5">
                    <div className="h-5 rounded bg-white border border-[#DCE8E4]" />
                    <div className="h-5 rounded bg-white border border-[#DCE8E4]" />
                    <div className="h-6 rounded bg-[#02998D] flex items-center justify-center text-[9px] font-semibold text-white">
                      Get in Touch
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
