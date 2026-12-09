import { useRef } from 'react';
import { Network, ShieldCheck, SlidersHorizontal, Target } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_PEAK } from '../../animations/gsapSetup';
import { DIFFERENTIATORS } from '../../data/siteData';
import { AnimatedIcon3D } from '../AnimatedIcon3D';
import { ScrollRevealText } from '../ScrollRevealText';

interface WhyChooseUsSectionProps {
  reducedMotion: boolean;
}

const DIFF_ICONS = [Target, SlidersHorizontal, Network, ShieldCheck];
const STICKY_OFFSETS = ['lg:top-24', 'lg:top-28', 'lg:top-32', 'lg:top-36'];

export function WhyChooseUsSection({ reducedMotion }: WhyChooseUsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.why-stack-card', {
        y: 48,
        rotateX: 8,
        opacity: 0,
        duration: 0.78,
        stagger: 0.12,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.why-stack-list',
          start: 'top 82%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="why-brightpeak"
      ref={sectionRef}
      aria-labelledby="why-heading"
      className="bg-white text-[#011E25] py-24 sm:py-32 border-b border-[#DCE8E4]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Anchor */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-xs font-medium text-[#02998D] mb-3">03. Why Choose BrightPeak</p>
            <ScrollRevealText
              id="why-heading"
              as="h2"
              mode="reveal"
              reducedMotion={reducedMotion}
              text="Problem-first clarity. Never cookie-cutter packages."
              className="font-[Sora] text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#011E25]"
            />
            <p className="mt-5 text-[15px] leading-relaxed text-[#607471]">
              Most agencies sell isolated deliverables off a fixed menu. BrightPeak starts by
              diagnosing what is slowing growth—then unites web engineering, brand positioning,
              demand systems, and automation under one accountable team.
            </p>

            <div className="mt-10 pt-8 border-t border-[#DCE8E4] grid grid-cols-2 gap-6 text-xs">
              <div>
                <p className="font-[Sora] text-sm font-semibold text-[#011E25]">One Unified Team</p>
                <p className="mt-1 text-[#607471] leading-relaxed">
                  Strategy, UI/UX, 3D motion, code, and RevOps aligned.
                </p>
              </div>
              <div>
                <p className="font-[Sora] text-sm font-semibold text-[#011E25]">Zero Lock-In</p>
                <p className="mt-1 text-[#607471] leading-relaxed">
                  Complete ownership of code, tokens, and workflows.
                </p>
              </div>
            </div>
          </div>

          {/* Right Sticky Stacking Scroll Card Deck */}
          <div className="why-stack-list scroll-3d-wrap lg:col-span-7 space-y-6">
            {DIFFERENTIATORS.map((item, idx) => {
              const IconComp = DIFF_ICONS[idx % DIFF_ICONS.length];
              const stickyClass = STICKY_OFFSETS[idx] ?? 'lg:top-36';
              return (
                <article
                  key={item.index}
                  className={`why-stack-card group lg:sticky ${stickyClass} rounded-2xl bg-white border border-[#DCE8E4] hover:border-[#02998D] p-7 sm:p-9 transition-colors duration-200`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                    <AnimatedIcon3D
                      icon={IconComp}
                      theme="light"
                      size="lg"
                      floatDelay={idx * 0.6}
                      reducedMotion={reducedMotion}
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-[Sora] text-xs font-semibold tabular-nums text-[#02998D]">
                          {item.index} Operating Principle
                        </span>
                        <span className="text-xs text-[#607471]">BrightPeak Standard</span>
                      </div>

                      <h3 className="mt-3 font-[Sora] text-xl sm:text-2xl font-semibold tracking-tight text-[#011E25] group-hover:text-[#02998D] transition-colors">
                        {item.title}
                      </h3>

                      <p className="mt-3.5 text-[15px] leading-relaxed text-[#607471]">
                        {item.detail}
                      </p>

                      <div className="mt-6 pt-4 border-t border-[#DCE8E4] flex items-center justify-between text-xs text-[#607471]">
                        <span>Verified Delivery Standard</span>
                        <span className="font-medium text-[#011E25]">{item.standard}</span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
