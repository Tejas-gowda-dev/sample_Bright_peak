import { useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Code2,
  Compass,
  Globe,
  Laptop,
  Lock,
  MapPin,
  MessageCircle,
  Palette,
  PhoneCall,
  RefreshCw,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  Tablet,
  Type,
} from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, EASE_PEAK } from '../../animations/gsapSetup';
import { PROCESS_PHASES, type NavTarget } from '../../data/siteData';
import { GlassButton } from '../ui/GlassButton';
import { cn } from '../../lib/utils';

interface ProcessSectionProps {
  onNavigate: (to: NavTarget, options?: { service?: string }) => void;
  reducedMotion: boolean;
}

const STEP_ICONS = [Compass, Palette, Code2, ShieldCheck, Rocket];

function StepArtifactVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="space-y-4 sm:space-y-6">
        <div className="rounded-[18px] sm:rounded-[20px] bg-[#F2F8F6] p-4 sm:p-6">
          <p className="font-[Sora] text-sm font-semibold text-[#011E25]">
            Approved Page Plan
          </p>
          <div className="mt-3 sm:mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 text-xs sm:text-sm font-medium text-[#011E25]">
            {['Home', 'Services', 'Portfolio', 'About', 'FAQ', 'Contact'].map((page) => (
              <div
                key={page}
                className="flex items-center gap-1.5 sm:gap-2 rounded-xl bg-white px-2.5 sm:px-3.5 py-2 sm:py-2.5"
              >
                <Check className="w-3.5 h-3.5 text-[#02998D] shrink-0" strokeWidth={2.5} />
                <span className="truncate">{page}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[18px] sm:rounded-[20px] bg-[#011E25] text-[#F2F8F6] p-4 sm:p-6">
          <p className="font-[Sora] text-sm font-semibold text-[#F2F8F6]">
            Project Clarity Before Kickoff
          </p>
          <div className="mt-3 sm:mt-4 space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-[#CDE2DC]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-4">
              <span>Primary Goal</span>
              <span className="font-medium text-[#8BC5B9]">Leads, Showcase, or Store</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-4">
              <span>Key Features</span>
              <span className="font-medium text-[#8BC5B9]">Scoped &amp; Agreed</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-4">
              <span>Timeline &amp; Budget</span>
              <span className="font-medium text-[#8BC5B9]">Locked Together</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="space-y-4 sm:space-y-6">
        <div className="rounded-[18px] sm:rounded-[20px] bg-[#F2F8F6] p-4 sm:p-6">
          <p className="font-[Sora] text-sm font-semibold text-[#011E25]">
            Brand Color Direction
          </p>
          <div className="mt-3 sm:mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
            {[
              { name: 'Mint White', hex: '#F2F8F6', bg: 'bg-[#F2F8F6]' },
              { name: 'Midnight Teal', hex: '#011E25', bg: 'bg-[#011E25]' },
              { name: 'Bright Aqua', hex: '#02998D', bg: 'bg-[#02998D]' },
              { name: 'Soft Mint', hex: '#8BC5B9', bg: 'bg-[#8BC5B9]' },
            ].map((swatch) => (
              <div key={swatch.hex} className="rounded-xl bg-white p-2 sm:p-2.5">
                <div className={cn('h-11 sm:h-14 w-full rounded-lg', swatch.bg)} />
                <p className="mt-2 font-[Sora] text-[11px] sm:text-xs font-semibold text-[#011E25] leading-tight">
                  {swatch.name}
                </p>
                <p className="text-[10.5px] sm:text-[11px] font-mono text-[#526865]">{swatch.hex}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[18px] sm:rounded-[20px] bg-[#011E25] text-[#F2F8F6] p-4 sm:p-6">
          <div className="flex items-center gap-2.5 text-[#8BC5B9]">
            <Type className="w-4 h-4 shrink-0" />
            <span className="text-xs font-medium">Typography &amp; Layout Approval</span>
          </div>
          <p className="mt-3 sm:mt-4 font-[Sora] text-xl sm:text-2xl font-semibold text-[#F2F8F6] leading-tight">
            Reach Your Digital Peak
          </p>
          <p className="mt-2 text-xs sm:text-sm text-[#CDE2DC] leading-relaxed">
            Clear display headings paired with comfortable reading copy, approved across desktop and
            mobile before a single line of code is written.
          </p>
        </div>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div className="space-y-4 sm:space-y-6">
        <div className="rounded-[18px] sm:rounded-[20px] bg-[#F2F8F6] p-4 sm:p-6">
          <p className="font-[Sora] text-sm font-semibold text-[#011E25]">
            Built Into Every Page
          </p>
          <div className="mt-3 sm:mt-4 space-y-2.5 sm:space-y-3">
            {[
              { icon: Code2, title: 'Clean, Modern Responsive Code', note: 'Scales smoothly on every screen' },
              { icon: MessageCircle, title: 'WhatsApp & Contact Forms', note: 'Direct customer inquiries' },
              { icon: PhoneCall, title: 'One-Tap Call & Google Maps', note: 'Effortless local contact' },
              { icon: Search, title: 'Basic SEO & Fast Assets', note: 'Search-ready & quick loading' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start sm:items-center gap-3 rounded-xl bg-white px-3 sm:px-4 py-2.5 sm:py-3"
                >
                  <span className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#E5F2EE] text-[#02998D] shrink-0">
                    <Icon className="w-4 h-4" strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-[Sora] text-xs sm:text-sm font-semibold text-[#011E25] leading-snug">
                      {item.title}
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#526865]">{item.note}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 rounded-[18px] sm:rounded-[20px] bg-[#011E25] text-[#F2F8F6] px-4 sm:px-6 py-3.5 sm:py-4">
          <MapPin className="w-4 h-4 text-[#02998D] shrink-0 mt-0.5 sm:mt-0" />
          <p className="text-xs sm:text-sm text-[#CDE2DC]">
            Every form, map pin, and call button is wired cleanly for real customer inquiries.
          </p>
        </div>
      </div>
    );
  }

  if (index === 3) {
    return (
      <div className="space-y-4 sm:space-y-6">
        <div className="rounded-[18px] sm:rounded-[20px] bg-[#F2F8F6] p-4 sm:p-6">
          <p className="font-[Sora] text-sm font-semibold text-[#011E25]">
            Tested Devices
          </p>
          <div className="mt-3 sm:mt-4 grid grid-cols-1 min-[420px]:grid-cols-3 gap-2 sm:gap-3">
            {[
              { icon: Smartphone, label: 'Mobile Phones' },
              { icon: Tablet, label: 'Tablets' },
              { icon: Laptop, label: 'Laptops' },
            ].map((device) => {
              const Icon = device.icon;
              return (
                <div
                  key={device.label}
                  className="flex min-[420px]:flex-col items-center justify-between min-[420px]:justify-center min-[420px]:text-center rounded-xl bg-white px-3 py-3 sm:py-4 gap-2"
                >
                  <div className="flex min-[420px]:flex-col items-center gap-2">
                    <Icon className="w-5 h-5 text-[#02998D] shrink-0" strokeWidth={1.9} />
                    <span className="font-[Sora] text-xs font-semibold text-[#011E25]">
                      {device.label}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#02998D] shrink-0">
                    <Check className="w-3 h-3" strokeWidth={2.5} />
                    <span>Passed</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-[18px] sm:rounded-[20px] bg-[#011E25] text-[#F2F8F6] p-4 sm:p-6 space-y-4 sm:space-y-5">
          <div>
            <p className="font-[Sora] text-sm font-semibold text-[#F2F8F6]">
              Major Browsers Verified
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3 text-center text-xs font-medium text-[#8BC5B9]">
              {['Chrome', 'Safari', 'Edge'].map((browser) => (
                <div key={browser} className="rounded-xl bg-[#062831] py-2 sm:py-2.5 px-2 sm:px-3 text-[#F2F8F6]">
                  {browser}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 text-xs sm:text-sm text-[#CDE2DC]">
            {['Page loading speed verified', 'Layout alignment checked on every size', 'Every link, button, and form tested'].map(
              (check) => (
                <div key={check} className="flex items-start sm:items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#02998D] shrink-0 mt-0.5 sm:mt-0" strokeWidth={2.4} />
                  <span>{check}</span>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="rounded-[18px] sm:rounded-[20px] bg-[#011E25] text-[#F2F8F6] p-4 sm:p-6">
        <div className="flex items-start sm:items-center gap-3">
          <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#02998D] text-white shrink-0">
            <Lock className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.9} />
          </span>
          <div className="min-w-0">
            <p className="font-[Sora] text-sm sm:text-base font-semibold text-[#F2F8F6]">
              Live on Your Own Domain
            </p>
            <p className="text-xs text-[#8BC5B9]">
              Secure hosting &amp; SSL protection enabled from launch day
            </p>
          </div>
        </div>

        <div className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 text-sm">
          {[
            { icon: Globe, label: 'Custom Domain' },
            { icon: ShieldCheck, label: 'SSL Security' },
            { icon: Lock, label: '100% Ownership' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-2.5 rounded-xl bg-[#062831] px-3 sm:px-3.5 py-2.5 sm:py-3 text-[#F2F8F6]"
              >
                <Icon className="w-4 h-4 text-[#8BC5B9] shrink-0" strokeWidth={1.9} />
                <span className="font-medium text-xs sm:text-[13px]">{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-[18px] sm:rounded-[20px] bg-[#F2F8F6] p-4 sm:p-6">
        <p className="font-[Sora] text-sm font-semibold text-[#011E25]">
          Ongoing Support After Launch
        </p>
        <div className="mt-3 sm:mt-4 space-y-2.5 sm:space-y-3">
          {[
            { icon: RefreshCw, label: 'Domain renewals & hosting management' },
            { icon: ShieldCheck, label: 'Proactive security updates & backups' },
            { icon: Rocket, label: 'Content updates & marketing support' },
          ].map((support) => {
            const Icon = support.icon;
            return (
              <div
                key={support.label}
                className="flex items-center gap-2.5 sm:gap-3 rounded-xl bg-white px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-[#011E25]"
              >
                <Icon className="w-4 h-4 text-[#02998D] shrink-0" strokeWidth={1.9} />
                <span className="font-medium">{support.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function ProcessSection({ onNavigate, reducedMotion }: ProcessSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const artifactRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState<number>(0);

  useGSAP(
    () => {
      if (reducedMotion || !railRef.current) return;
      const items = railRef.current.querySelectorAll<HTMLElement>('[data-step-item]');
      const triggers: ScrollTrigger[] = [];

      items.forEach((el, idx) => {
        const st = ScrollTrigger.create({
          trigger: el,
          start: 'top 62%',
          end: 'bottom 42%',
          onEnter: () => setActiveIdx(idx),
          onEnterBack: () => setActiveIdx(idx),
        });
        triggers.push(st);
      });

      return () => {
        triggers.forEach((t) => t.kill());
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  useGSAP(
    () => {
      if (reducedMotion || !artifactRef.current) return;
      gsap.fromTo(
        artifactRef.current,
        { opacity: 0.4, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.34,
          ease: EASE_PEAK,
          clearProps: 'transform,opacity',
        }
      );
    },
    { scope: sectionRef, dependencies: [activeIdx, reducedMotion] }
  );

  const activePhase = PROCESS_PHASES[activeIdx] ?? PROCESS_PHASES[0];
  const ActiveIcon = STEP_ICONS[activeIdx] ?? Compass;

  return (
    <section
      id="our-process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="scroll-mt-28 sage-mint-gradient text-[#011E25] py-24 sm:py-32"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-[Sora] text-sm font-semibold text-[#02998D] mb-2.5">
            How We Work
          </p>
          <h2
            id="process-heading"
            className="font-[Sora] text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.12] text-[#011E25]"
          >
            Our 5-Step Web Development Process
          </h2>
          <p className="mt-4 text-sm sm:text-base lg:text-[17px] leading-[1.68] text-[#354E52] max-w-2xl">
            No guesswork, no hidden surprises. From our first conversation to launch day and beyond,
            here is exactly how we build your website.
          </p>
        </div>

        {/* Onboarding Rail (Left) + Sticky Artifact Panel (Right) */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Progressive Vertical Onboarding Rail */}
          <div ref={railRef} className="lg:col-span-6 relative">
            {/* Continuous Vertical Rail Line */}
            <span
              aria-hidden="true"
              className="absolute left-[17px] sm:left-[21px] top-6 bottom-6 w-[2px] bg-[#C6DBD5]"
            />

            <ol className="space-y-8 sm:space-y-10">
              {PROCESS_PHASES.map((phase, idx) => {
                const IconComp = STEP_ICONS[idx] ?? Compass;
                const isActive = idx === activeIdx;
                const isCompleted = idx < activeIdx;

                return (
                  <li key={phase.step} data-step-item className="relative pl-12 sm:pl-16">
                    {/* Rail Node */}
                    <button
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`View step: ${phase.title}`}
                      className={cn(
                        'absolute left-0 top-0 inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full transition-colors duration-200 ease-peak cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#02998D]',
                        isActive
                          ? 'bg-[#02998D] text-white'
                          : isCompleted
                            ? 'bg-[#011E25] text-[#F2F8F6]'
                            : 'bg-white text-[#011E25] hover:bg-[#E5F2EE]'
                      )}
                    >
                      <IconComp className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.9} />
                    </button>

                    {/* Clickable Step Narrative */}
                    <button
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      onMouseEnter={() => setActiveIdx(idx)}
                      className={cn(
                        'block w-full text-left rounded-[20px] sm:rounded-[22px] p-4 sm:p-6 transition-colors duration-200 ease-peak cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#02998D]',
                        isActive ? 'bg-white' : 'bg-transparent hover:bg-white'
                      )}
                    >
                      <h3 className="font-[Sora] text-base sm:text-xl font-semibold leading-snug text-[#011E25]">
                        {phase.title}
                      </h3>

                      <p className="mt-2 sm:mt-2.5 text-sm sm:text-[15px] leading-[1.68] text-[#354E52]">
                        {phase.summary}
                      </p>

                      <p
                        className={cn(
                          'mt-3 sm:mt-4 text-xs font-semibold transition-colors duration-200',
                          isActive ? 'text-[#02998D]' : 'text-[#526865]'
                        )}
                      >
                        Output: {phase.artifactLabel}
                      </p>
                    </button>

                    {/* Mobile / Tablet Inline Artifact Preview */}
                    <div className="lg:hidden mt-3.5 rounded-[20px] sm:rounded-[24px] bg-white p-3 sm:p-5">
                      <StepArtifactVisual index={idx} />
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Desktop Sticky Artifact Preview Panel */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
            <div
              ref={artifactRef}
              className="rounded-[28px] bg-white p-8 xl:p-9 shadow-[0_22px_54px_-24px_rgba(1,30,37,0.12)]"
            >
              <div className="flex items-start justify-between gap-4 pb-6">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#02998D] text-white shrink-0">
                    <ActiveIcon className="w-5 h-5" strokeWidth={1.9} />
                  </span>
                  <div>
                    <h4 className="font-[Sora] text-lg font-semibold text-[#011E25] leading-snug">
                      {activePhase.artifactLabel}
                    </h4>
                    <p className="text-xs text-[#526865] mt-0.5">{activePhase.title}</p>
                  </div>
                </div>
              </div>

              <StepArtifactVisual index={activeIdx} />

              <div className="mt-7 pt-2 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#526865]">
                  Clear milestone review at every stage before moving forward.
                </p>
                <GlassButton
                  tone="teal"
                  size="sm"
                  onClick={() => onNavigate('#quick-inquiry')}
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </GlassButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
