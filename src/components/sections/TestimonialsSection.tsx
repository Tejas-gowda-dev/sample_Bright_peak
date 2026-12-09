import { useRef } from 'react';
import { ArrowRight, Award, MessageSquareQuote, ShieldCheck } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_PEAK } from '../../animations/gsapSetup';
import { TESTIMONIAL_SLOTS, type NavTarget } from '../../data/siteData';
import { AnimatedIcon3D } from '../AnimatedIcon3D';
import { ScrollRevealText } from '../ScrollRevealText';
import { GlassButton } from '../ui/GlassButton';

interface TestimonialsSectionProps {
  onNavigate: (to: NavTarget) => void;
  reducedMotion: boolean;
}

const SLOT_ICONS = [Award, ShieldCheck, MessageSquareQuote];

export function TestimonialsSection({ onNavigate, reducedMotion }: TestimonialsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.endorsement-row', {
        y: 34,
        rotateX: 8,
        opacity: 0,
        duration: 0.74,
        stagger: 0.12,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.endorsement-stack',
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      aria-labelledby="testimonials-heading"
      className="bg-white text-[#011E25] py-24 sm:py-32 border-b border-[#DCE8E4]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Sticky Policy Narrative */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-xs font-medium text-[#02998D] mb-3">
              08. Client Endorsements · Verified Policy
            </p>
            <ScrollRevealText
              id="testimonials-heading"
              as="h2"
              mode="reveal"
              reducedMotion={reducedMotion}
              text="Reserved for attributable client voices—never fabricated reviews."
              className="font-[Sora] text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#011E25]"
            />
            <p className="mt-4 text-[15px] leading-relaxed text-[#607471]">
              We believe trust begins with transparency. Every endorsement published here will carry
              real client attribution and concrete project outcomes.
            </p>

            <div className="mt-7">
              <GlassButton tone="light" onClick={() => onNavigate('#quick-inquiry')}>
                <span>Request References or Share Feedback</span>
                <ArrowRight className="w-4 h-4 text-[#02998D] transition-transform duration-200 group-hover/glass:translate-x-0.5" />
              </GlassButton>
            </div>
          </div>

          {/* Right Stacked Editorial Endorsement Slots */}
          <div className="endorsement-stack scroll-3d-wrap lg:col-span-8 space-y-5">
            {TESTIMONIAL_SLOTS.map((slot, idx) => {
              const IconComp = SLOT_ICONS[idx % SLOT_ICONS.length];
              return (
                <article
                  key={slot.slotId}
                  className="endorsement-row group rounded-2xl border border-dashed border-[#C5D8D2] bg-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start gap-5 transition-colors duration-200 hover:border-[#02998D]"
                >
                  <AnimatedIcon3D
                    icon={IconComp}
                    theme="light"
                    size="md"
                    floatDelay={idx * 0.65}
                    reducedMotion={reducedMotion}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-[Sora] text-xs font-semibold text-[#02998D] tabular-nums">
                        {slot.label}
                      </p>
                      <p className="text-xs font-medium text-[#011E25]">{slot.engagementType}</p>
                    </div>

                    <p className="mt-3 text-[15px] leading-relaxed text-[#607471]">
                      {slot.placeholderNote}
                    </p>

                    <p className="mt-4 pt-3.5 border-t border-[#DCE8E4] text-xs text-[#607471]">
                      Status · Awaiting verified partner attribution
                    </p>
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
