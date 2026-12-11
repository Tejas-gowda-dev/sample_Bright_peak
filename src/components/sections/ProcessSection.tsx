import { useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Compass,
  Figma,
  Gauge,
  Lock,
  Rocket,
  Search,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from '../../animations/gsapSetup';
import { PROCESS_PHASES, type NavTarget } from '../../data/siteData';
import { AnimatedIcon3D } from '../AnimatedIcon3D';
import { WhatsAppGlyph } from '../QuickWhatsAppQuiz';
import { ScrollRevealText } from '../ScrollRevealText';
import { GlassButton } from '../ui/GlassButton';
import { cn } from '../../lib/utils';

interface ProcessSectionProps {
  onNavigate: (to: NavTarget, options?: { service?: string }) => void;
  reducedMotion: boolean;
}

const STAGE_ICONS = [Compass, Figma, Code2, Rocket];

export function ProcessSection({ onNavigate, reducedMotion }: ProcessSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageTrackRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0.25);

  // Tie the 4-stage progression and progress bar directly to scroll position
  useGSAP(
    () => {
      if (reducedMotion || !stageTrackRef.current) return;

      const trigger = ScrollTrigger.create({
        trigger: stageTrackRef.current,
        start: 'top 68%',
        end: 'bottom 38%',
        scrub: true,
        onUpdate: (self) => {
          const p = Math.max(0, Math.min(1, self.progress));
          setScrollProgress(p);
          const nextIdx = Math.min(
            PROCESS_PHASES.length - 1,
            Math.floor(p * PROCESS_PHASES.length)
          );
          setActiveIdx(nextIdx);
        },
      });

      return () => {
        trigger.kill();
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const activePhase = PROCESS_PHASES[activeIdx] ?? PROCESS_PHASES[0];
  const ActiveIcon = STAGE_ICONS[activeIdx] ?? Compass;
  const effectiveProgress = reducedMotion
    ? (activeIdx + 1) / PROCESS_PHASES.length
    : Math.max((activeIdx + 0.35) / PROCESS_PHASES.length, scrollProgress);

  return (
    <section
      id="our-process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="scroll-mt-28 bg-[#F2F8F6] text-[#011E25] py-24 sm:py-32 border-b border-[#DCE8E4]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Centered Section Header + Scroll-Linked Progress Bar */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto pb-12 border-b border-[#DCE8E4]">
          <p className="text-xs sm:text-sm font-semibold text-[#02998D] mb-3">
            03. How We Work · Scroll-Linked 4-Stage Journey
          </p>
          <ScrollRevealText
            id="process-heading"
            as="h2"
            mode="reveal"
            reducedMotion={reducedMotion}
            text="From wireframe blueprint to live domain, SEO rankings, and daily customer leads."
            className="font-[Sora] text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] leading-[1.16] text-[#011E25]"
          />
          <p className="mt-4 text-sm sm:text-[15.5px] leading-relaxed text-[#526865] max-w-2xl">
            Scroll through our 4-stage execution pipeline—or tap any stage—to see how your
            project evolves from initial discovery into a high-converting website and lead engine.
          </p>

          {/* Centered Live Scroll Progress Readout */}
          <div className="mt-7 w-full max-w-md rounded-2xl bg-white border border-[#DCE8E4] p-4 text-left shadow-2xs">
            <div className="flex items-center justify-between gap-2 text-xs mb-2">
              <span className="font-[Sora] font-semibold text-[#011E25] truncate">
                Stage {activePhase.step} of 04 · {activePhase.title}
              </span>
              <span className="font-mono font-semibold text-[#02998D] tabular-nums shrink-0">
                {Math.round(effectiveProgress * 100)}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#F2F8F6] overflow-hidden border border-[#DCE8E4]">
              <div
                className="h-full bg-[#02998D] origin-left transition-transform duration-150 ease-out"
                style={{ transform: `scaleX(${effectiveProgress})` }}
              />
            </div>
            <div className="mt-2.5 grid grid-cols-4 gap-1 text-[10.5px] sm:text-[11px] font-mono text-[#526865] tabular-nums text-center">
              <span className="truncate">01 Wireframe</span>
              <span className="truncate">02 Figma</span>
              <span className="truncate">03 Code/SEO</span>
              <span className="truncate">04 Live/Ads</span>
            </div>
          </div>
        </div>

        {/* Main 2-Column Scroll-Linked Split: Left 4 Stage Cards | Right Sticky Morphing 3D Device Canvas */}
        <div
          ref={stageTrackRef}
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Left Column: 4 Scroll-Triggered Client Journey Steps */}
          <div className="lg:col-span-6 space-y-6">
            {PROCESS_PHASES.map((phase, idx) => {
              const IconComp = STAGE_ICONS[idx] ?? Compass;
              const isCurrent = idx === activeIdx;
              const isPassed = idx < activeIdx;

              return (
                <article
                  key={phase.step}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={cn(
                    'group relative rounded-2xl border p-6 sm:p-7 transition-all duration-200 cursor-pointer',
                    isCurrent
                      ? 'bg-white border-[#02998D] shadow-[0_16px_40px_rgba(1,30,37,0.08)]'
                      : isPassed
                        ? 'bg-white/85 border-[#DCE8E4] hover:border-[#02998D]/60'
                        : 'bg-white/65 border-[#DCE8E4] hover:bg-white/90 hover:border-[#02998D]/60'
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <AnimatedIcon3D
                        icon={IconComp}
                        theme={isCurrent ? 'teal' : 'light'}
                        size="sm"
                        reducedMotion={reducedMotion}
                      />
                      <div>
                        <span className="font-mono text-xs font-semibold text-[#02998D] tabular-nums">
                          Step {phase.step} · {phase.artifactLabel}
                        </span>
                        <h3 className="font-[Sora] text-xl font-semibold tracking-tight text-[#011E25] mt-0.5">
                          {phase.title}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={cn(
                        'font-mono text-xs font-semibold tabular-nums px-2.5 py-1 rounded-lg border shrink-0',
                        isCurrent
                          ? 'bg-[#02998D] text-white border-[#02998D]'
                          : isPassed
                            ? 'bg-[#F2F8F6] text-[#02998D] border-[#DCE8E4]'
                            : 'bg-[#F2F8F6] text-[#526865] border-[#DCE8E4]'
                      )}
                    >
                      {phase.step}/04
                    </span>
                  </div>

                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#526865]">
                    {phase.summary}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#DCE8E4]">
                    <p className="font-[Sora] text-xs font-semibold text-[#011E25] mb-2.5">
                      Stage Deliverables:
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#354E52]">
                      {phase.outputs.map((output) => (
                        <li key={output} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#02998D] shrink-0" />
                          <span>{output}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right Column: Sticky 3D Glassmorphic Visual Stage Transforming Across Steps 01 -> 04 */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="rounded-[26px] bg-white border border-[#DCE8E4] shadow-[0_22px_54px_-14px_rgba(1,30,37,0.12)] p-5 sm:p-7 overflow-hidden">
              {/* Stage Top Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#DCE8E4]">
                <div className="flex items-center gap-3">
                  <AnimatedIcon3D
                    icon={ActiveIcon}
                    theme="teal"
                    size="sm"
                    reducedMotion={reducedMotion}
                  />
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#02998D] tabular-nums">
                      STEP {activePhase.step} VISUAL ARTIFACT
                    </p>
                    <h4 className="font-[Sora] text-base sm:text-lg font-semibold text-[#011E25]">
                      {activePhase.artifactLabel}
                    </h4>
                  </div>
                </div>

                {/* Quick Step Switcher Pills */}
                <div className="flex items-center gap-1 bg-[#F2F8F6] p-1 rounded-xl border border-[#DCE8E4]">
                  {PROCESS_PHASES.map((p, i) => (
                    <button
                      key={p.step}
                      type="button"
                      onClick={() => setActiveIdx(i)}
                      className={cn(
                        'px-2.5 py-1 rounded-lg font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer',
                        i === activeIdx
                          ? 'bg-[#02998D] text-white'
                          : 'text-[#526865] hover:text-[#011E25]'
                      )}
                    >
                      {p.step}
                    </button>
                  ))}
                </div>
              </div>

              {/* Morphing Visual Canvas for Active Stage */}
              <div className="mt-5 rounded-2xl bg-gradient-to-br from-[#F7FBFA] via-white to-[#EEF7F4] border border-[#DCE8E4] p-5 min-h-[320px] flex flex-col justify-between relative overflow-hidden">
                {/* STAGE 01: Discovery & Strategy — Wireframe Blueprint */}
                {activeIdx === 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-mono text-[#02998D] border-b border-dashed border-[#02998D]/40 pb-2.5">
                      <span>BLUEPRINT // SITEMAP &amp; FUNNEL ARCHITECTURE</span>
                      <span className="tabular-nums">GRID: 12-COL</span>
                    </div>

                    {/* Sitemap Node Tree */}
                    <div className="grid grid-cols-3 gap-2.5 text-center font-mono text-xs">
                      <div className="col-span-3 rounded-xl border-2 border-dashed border-[#02998D] bg-white/80 py-2.5 px-3 font-semibold text-[#011E25]">
                        00. Landing Hero + Value Proposition + Trust Strip
                      </div>
                      <div className="rounded-xl border border-dashed border-[#011E25]/35 bg-white/70 py-2.5 px-2 text-[#011E25]">
                        01. Core Services
                      </div>
                      <div className="rounded-xl border border-dashed border-[#011E25]/35 bg-white/70 py-2.5 px-2 text-[#011E25]">
                        02. Industry Proof
                      </div>
                      <div className="rounded-xl border border-dashed border-[#02998D] bg-[#02998D]/10 py-2.5 px-2 font-semibold text-[#02998D]">
                        03. WhatsApp Lead
                      </div>
                    </div>

                    {/* Wireframe Skeleton Preview */}
                    <div className="rounded-xl border border-dashed border-[#02998D]/60 bg-white/75 p-4 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="h-3 w-24 rounded bg-[#011E25]/20" />
                        <span className="h-5 w-28 rounded-full border border-dashed border-[#02998D] text-[10px] font-mono text-[#02998D] flex items-center justify-center">
                          PRIMARY_CTA
                        </span>
                      </div>
                      <div className="h-4 w-3/4 rounded bg-[#011E25]/15" />
                      <div className="h-3 w-1/2 rounded bg-[#02998D]/25" />
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <div className="h-14 rounded-lg border border-dashed border-[#011E25]/25 flex items-center justify-center font-mono text-[10px] text-[#526865]">
                          [TRUST_PROOF_SLOT]
                        </div>
                        <div className="h-14 rounded-lg border border-dashed border-[#02998D]/50 flex items-center justify-center font-mono text-[10px] text-[#02998D]">
                          [3_TAP_QUIZ_FUNNEL]
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STAGE 02: UI/UX Design & Content Structure — High-Fidelity Figma Mockup */}
                {activeIdx === 1 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-mono text-[#011E25] border-b border-[#DCE8E4] pb-2.5">
                      <span className="inline-flex items-center gap-1.5 text-[#02998D] font-semibold">
                        <Figma className="w-3.5 h-3.5" />
                        <span>Figma Component Canvas · Desktop + Mobile</span>
                      </span>
                      <span className="text-[#526865] tabular-nums">Auto-Layout · v2.4</span>
                    </div>

                    {/* High-Fidelity Artboard + Design Tokens */}
                    <div className="grid grid-cols-12 gap-3 items-stretch">
                      <div className="col-span-8 rounded-xl bg-white border-2 border-[#02998D] p-3.5 shadow-sm flex flex-col justify-between">
                        <div className="flex items-center justify-between text-[10px] font-mono text-[#02998D]">
                          <span>Frame: Hero_Conversion_Desktop</span>
                          <span>1440px</span>
                        </div>
                        <div className="my-2.5 space-y-1.5">
                          <span className="inline-block text-[10px] font-semibold text-[#02998D]">
                            Sora 600 · Display Headline
                          </span>
                          <p className="font-[Sora] text-sm font-semibold text-[#011E25] leading-snug">
                            Websites That Build Instant Buyer Trust.
                          </p>
                          <p className="text-[11px] text-[#526865]">
                            Plus Jakarta Sans body prose engineered for clarity and thumb-first
                            action.
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-[#02998D] text-white text-[10.5px] font-semibold">
                            Get Free Audit
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-[#F2F8F6] border border-[#DCE8E4] text-[#011E25] text-[10.5px] font-medium">
                            WhatsApp Chat
                          </span>
                        </div>
                      </div>

                      <div className="col-span-4 rounded-xl bg-[#011E25] text-white p-3 flex flex-col justify-between">
                        <span className="text-[10px] font-mono text-[#38D3C4]">
                          Brand Tokens
                        </span>
                        <div className="space-y-1.5 my-2">
                          <div className="flex items-center gap-2 text-[10.5px] font-mono">
                            <span className="w-3.5 h-3.5 rounded bg-[#02998D]" />
                            <span>#02998D</span>
                          </div>
                          <div className="flex items-center gap-2 text-[10.5px] font-mono">
                            <span className="w-3.5 h-3.5 rounded bg-[#38D3C4]" />
                            <span>#38D3C4</span>
                          </div>
                          <div className="flex items-center gap-2 text-[10.5px] font-mono">
                            <span className="w-3.5 h-3.5 rounded bg-[#F2F8F6]" />
                            <span>#F2F8F6</span>
                          </div>
                        </div>
                        <span className="text-[10px] text-[#B8CFC9]">WCAG AA Verified</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* STAGE 03: Development, Speed & SEO Setup — Responsive Code + PageSpeed & SEO Tags */}
                {activeIdx === 2 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-mono border-b border-[#DCE8E4] pb-2.5">
                      <span className="text-[#02998D] font-semibold">
                        BUILD // MOBILE-FIRST CODE + SCHEMA.ORG SEO
                      </span>
                      <span className="text-[#011E25] font-semibold tabular-nums">
                        LCP: 0.8s · CLS: 0.00
                      </span>
                    </div>

                    {/* Code & Schema Tag Block */}
                    <div className="rounded-xl bg-[#011E25] text-[#F2F8F6] p-3.5 font-mono text-[11px] leading-relaxed space-y-1">
                      <p className="text-[#38D3C4]">
                        &lt;head&gt; &lt;!-- Technical SEO &amp; Local Business Schema --&gt;
                      </p>
                      <p className="pl-2">
                        &lt;title&gt;Your Business · Top-Rated Local Specialist&lt;/title&gt;
                      </p>
                      <p className="pl-2 text-[#B8CFC9]">
                        &lt;script type=&quot;application/ld+json&quot;&gt;&#123; &quot;@type&quot;:
                        &quot;LocalBusiness&quot; &#125;&lt;/script&gt;
                      </p>
                      <p className="text-[#38D3C4]">&lt;/head&gt;</p>
                    </div>

                    {/* PageSpeed & SEO Readiness Scorecards */}
                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="rounded-xl bg-white border border-[#DCE8E4] p-3 text-center">
                        <Gauge className="w-4 h-4 text-[#02998D] mx-auto mb-1" />
                        <p className="font-mono text-base font-semibold text-[#011E25] tabular-nums">
                          99/100
                        </p>
                        <p className="text-[10.5px] text-[#526865]">Mobile PageSpeed</p>
                      </div>
                      <div className="rounded-xl bg-white border border-[#DCE8E4] p-3 text-center">
                        <Search className="w-4 h-4 text-[#02998D] mx-auto mb-1" />
                        <p className="font-mono text-base font-semibold text-[#011E25] tabular-nums">
                          100%
                        </p>
                        <p className="text-[10.5px] text-[#526865]">On-Page SEO Tags</p>
                      </div>
                      <div className="rounded-xl bg-white border border-[#DCE8E4] p-3 text-center">
                        <ShieldCheck className="w-4 h-4 text-[#02998D] mx-auto mb-1" />
                        <p className="font-mono text-base font-semibold text-[#02998D] tabular-nums">
                          Active
                        </p>
                        <p className="text-[10.5px] text-[#526865]">Conversion Pixels</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* STAGE 04: Launch, Ads & Ongoing Support — Live Domain, SSL Lock & Leads Flowing In */}
                {activeIdx === 3 && (
                  <div className="space-y-4">
                    {/* Live SSL Domain Header */}
                    <div className="flex items-center justify-between gap-2 rounded-xl bg-[#011E25] text-white px-3.5 py-2.5">
                      <div className="flex items-center gap-2 text-xs font-mono">
                        <Lock className="w-3.5 h-3.5 text-[#38D3C4] shrink-0" />
                        <span>https://yourbusiness.com</span>
                      </div>
                      <span className="font-mono text-[11px] text-[#38D3C4] tabular-nums">
                        SSL Verified · 99.98% Uptime
                      </span>
                    </div>

                    {/* Google & Meta Ads Live Lead Stream */}
                    <div className="space-y-2.5">
                      <div className="rounded-xl bg-white border border-[#02998D] p-3 flex items-center justify-between gap-3 shadow-2xs">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#02998D] text-white shrink-0">
                            <WhatsAppGlyph className="w-4 h-4" />
                          </span>
                          <div>
                            <p className="font-[Sora] text-xs font-semibold text-[#011E25]">
                              New WhatsApp Lead · Google Search Ad
                            </p>
                            <p className="text-[11px] text-[#526865]">
                              &quot;Hi, I need a quote and want to start this month.&quot;
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-[10.5px] font-semibold text-[#02998D] tabular-nums shrink-0">
                          Just now
                        </span>
                      </div>

                      <div className="rounded-xl bg-white border border-[#DCE8E4] p-3 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#F2F8F6] text-[#02998D] shrink-0">
                            <TrendingUp className="w-4 h-4" />
                          </span>
                          <div>
                            <p className="font-[Sora] text-xs font-semibold text-[#011E25]">
                              Meta (Instagram &amp; FB) Retargeting Campaign
                            </p>
                            <p className="text-[11px] text-[#526865]">
                              4.6x Tracked ROAS · 100% Client-Owned Ad Account
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-[10.5px] font-semibold text-[#011E25] tabular-nums shrink-0">
                          Active
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Stage Footer CTA Bar */}
                <div className="mt-5 pt-4 border-t border-[#DCE8E4] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#526865]">
                    Ready to start at <strong className="text-[#011E25]">Step 01</strong> with a
                    free audit?
                  </span>
                  <GlassButton
                    tone="teal"
                    size="sm"
                    onClick={() => onNavigate('#quick-inquiry')}
                  >
                    <span>Start Your Free Audit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </GlassButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
