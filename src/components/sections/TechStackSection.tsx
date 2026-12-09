import { useRef, useState } from 'react';
import { BarChart3, Box, MonitorSmartphone, Workflow } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_PEAK } from '../../animations/gsapSetup';
import { TECH_GROUPS } from '../../data/siteData';
import { AnimatedIcon3D } from '../AnimatedIcon3D';
import { ScrollRevealText } from '../ScrollRevealText';

interface TechStackSectionProps {
  reducedMotion: boolean;
}

const TECH_ICONS = [MonitorSmartphone, Box, BarChart3, Workflow];

export function TechStackSection({ reducedMotion }: TechStackSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const activeGroup = TECH_GROUPS[activeIndex] ?? TECH_GROUPS[0];
  const ActiveIcon = TECH_ICONS[activeIndex % TECH_ICONS.length];

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.tech-tab-card', {
        y: 34,
        rotateX: 8,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.tech-tabs-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.tech-spec-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.tech-spec-board',
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="technology-stack"
      ref={sectionRef}
      aria-labelledby="tech-heading"
      className="bg-white text-[#011E25] py-24 sm:py-32 border-b border-[#DCE8E4]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#DCE8E4]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#02998D] mb-3">06. Technology Stack</p>
            <ScrollRevealText
              id="tech-heading"
              as="h2"
              mode="reveal"
              reducedMotion={reducedMotion}
              text="Modern, proven technologies chosen for longevity and speed."
              className="font-[Sora] text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#011E25]"
            />
          </div>
          <p className="text-sm text-[#607471] max-w-md leading-relaxed">
            Select any architecture layer below to inspect the open, widely supported frameworks we
            use—zero proprietary lock-in.
          </p>
        </div>

        {/* 4 Interactive 3D Layer Selector Cards */}
        <div
          role="tablist"
          aria-label="Technology architecture layers"
          className="tech-tabs-grid scroll-3d-wrap mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {TECH_GROUPS.map((group, idx) => {
            const IconComp = TECH_ICONS[idx % TECH_ICONS.length];
            const isSelected = idx === activeIndex;

            return (
              <button
                key={group.category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`tech-tab-card group rounded-2xl p-[1.25px] text-left transition-all duration-200 ease-peak hover:-translate-y-0.5 cursor-pointer ${
                  isSelected
                    ? 'glass-btn-rim-teal shadow-[0_14px_34px_rgba(2,153,141,0.28)]'
                    : 'glass-btn-rim-light shadow-[0_6px_20px_rgba(1,30,37,0.05)]'
                }`}
              >
                <div
                  className={`h-full w-full flex flex-col justify-between rounded-[15px] p-5 transition-colors ${
                    isSelected
                      ? 'glass-btn-surface-teal text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.45)]'
                      : 'glass-btn-surface-light text-[#011E25] shadow-[inset_0_1px_1px_rgba(255,255,255,0.92)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <AnimatedIcon3D
                      icon={IconComp}
                      theme={isSelected ? 'teal' : 'light'}
                      size="sm"
                      floatDelay={idx * 0.55}
                      reducedMotion={reducedMotion}
                    />
                    <span
                      className={`font-[Sora] text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-[#B9F5EE]' : 'text-[#02998D]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="mt-5">
                    <span className="block font-[Sora] text-sm font-semibold leading-snug">
                      {group.category}
                    </span>
                    <span
                      className={`mt-1 block text-xs leading-relaxed ${
                        isSelected ? 'text-[#E3FAF7]' : 'text-[#607471]'
                      }`}
                    >
                      {group.technologies.length} core standards
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Architectural Specification Board */}
        <div
          role="tabpanel"
          aria-label={activeGroup.category}
          className="tech-spec-board mt-6 rounded-2xl bg-white border border-[#DCE8E4] p-7 sm:p-10"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#DCE8E4]">
            <div className="flex items-center gap-4">
              <AnimatedIcon3D
                icon={ActiveIcon}
                theme="light"
                size="md"
                reducedMotion={reducedMotion}
              />
              <div>
                <p className="text-xs font-medium text-[#02998D] tabular-nums">
                  Layer 0{activeIndex + 1} · Production Stack
                </p>
                <h3 className="font-[Sora] text-xl sm:text-2xl font-semibold text-[#011E25]">
                  {activeGroup.category}
                </h3>
              </div>
            </div>
            <p className="text-sm text-[#607471] max-w-md leading-relaxed">{activeGroup.focus}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {activeGroup.technologies.map((tech, idx) => (
              <div
                key={tech.name}
                className="tech-spec-card rounded-xl bg-[#F2F8F6] border border-[#DCE8E4] p-5 flex items-start justify-between gap-4"
              >
                <div>
                  <p className="font-[Sora] text-sm sm:text-base font-semibold text-[#011E25]">
                    {tech.name}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#607471]">
                    {tech.role}
                  </p>
                </div>
                <span className="font-[Sora] text-xs font-semibold tabular-nums text-[#02998D] shrink-0">
                  0{idx + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
