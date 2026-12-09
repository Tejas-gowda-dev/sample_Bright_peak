import { useRef, useState } from 'react';
import { HelpCircle, Minus, Plus } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_PEAK } from '../../animations/gsapSetup';
import { FAQS } from '../../data/siteData';
import { AnimatedIcon3D } from '../AnimatedIcon3D';
import { ScrollRevealText } from '../ScrollRevealText';

interface FaqSectionProps {
  reducedMotion: boolean;
}

export function FaqSection({ reducedMotion }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.faq-card', {
        y: 28,
        opacity: 0,
        duration: 0.68,
        stagger: 0.08,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.faq-card-list',
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="faq"
      ref={sectionRef}
      aria-labelledby="faq-heading"
      itemScope
      itemType="https://schema.org/FAQPage"
      className="scroll-mt-28 bg-white text-[#011E25] py-24 sm:py-32 border-b border-[#DCE8E4]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Emblem & Editorial Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="mb-6">
              <AnimatedIcon3D
                icon={HelpCircle}
                theme="teal"
                size="lg"
                reducedMotion={reducedMotion}
              />
            </div>
            <p className="text-xs font-medium text-[#02998D] mb-3">09. FAQ</p>
            <ScrollRevealText
              id="faq-heading"
              as="h2"
              mode="reveal"
              reducedMotion={reducedMotion}
              text="Common questions on scope, performance, and ownership."
              className="font-[Sora] text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#011E25]"
            />
            <p className="mt-4 text-[15px] leading-relaxed text-[#607471]">
              Straight answers on how BrightPeak diagnoses bottlenecks, builds custom web systems,
              and hands over complete code ownership.
            </p>
          </div>

          {/* Right Sculpted Accordion Card Stack */}
          <div className="faq-card-list lg:col-span-8 space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openId === faq.id;
              const panelId = `${faq.id}-panel`;
              return (
                <div
                  key={faq.id}
                  itemScope
                  itemProp="mainEntity"
                  itemType="https://schema.org/Question"
                  className={`faq-card rounded-2xl border bg-white transition-colors duration-200 ${
                    isOpen
                      ? 'border-[#02998D]'
                      : 'border-[#DCE8E4] hover:border-[#02998D]/60'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full min-h-[64px] px-6 py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-[Sora] text-xs font-semibold tabular-nums text-[#02998D]">
                        0{idx + 1}.
                      </span>
                      <span
                        itemProp="name"
                        className="font-[Sora] text-base sm:text-lg font-medium text-[#011E25] group-hover:text-[#02998D] transition-colors"
                      >
                        {faq.question}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border shrink-0 transition-colors duration-150 ${
                        isOpen
                          ? 'bg-[#02998D] border-[#02998D] text-white'
                          : 'bg-[#F2F8F6] border-[#DCE8E4] text-[#011E25]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    itemScope
                    itemProp="acceptedAnswer"
                    itemType="https://schema.org/Answer"
                    hidden={!isOpen}
                    className="px-6 pb-6 pl-[54px] pr-6 text-[15px] leading-relaxed text-[#607471]"
                  >
                    <p itemProp="text" data-aeo-answer="true">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
