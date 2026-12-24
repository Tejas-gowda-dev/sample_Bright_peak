import { useMemo } from 'react';
import { HelpCircle } from 'lucide-react';
import { FAQS } from '../../data/siteData';
import { AnimatedIcon3D } from '../AnimatedIcon3D';
import { ScrollRevealText } from '../ScrollRevealText';
import {
  LiquidAccordion,
  type LiquidAccordionItem,
} from '../ui/liquid-glass-accordion';

interface FaqSectionProps {
  reducedMotion: boolean;
}

export function FaqSection({ reducedMotion }: FaqSectionProps) {
  const accordionItems: LiquidAccordionItem[] = useMemo(
    () =>
      FAQS.map((faq) => ({
        id: faq.id,
        question: faq.question,
        answer: faq.answer,
      })),
    []
  );

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      itemScope
      itemType="https://schema.org/FAQPage"
      className="scroll-mt-28 sage-mint-gradient text-[#011E25] py-24 sm:py-32"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Emblem & Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="mb-6">
              <AnimatedIcon3D
                icon={HelpCircle}
                theme="teal"
                size="lg"
                reducedMotion={reducedMotion}
              />
            </div>
            <ScrollRevealText
              id="faq-heading"
              as="h2"
              mode="reveal"
              reducedMotion={reducedMotion}
              text="Frequently Asked Questions"
              className="font-[Sora] text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#011E25]"
            />
            <p className="mt-4 text-[15px] leading-relaxed text-[#607471]">
              Straightforward answers to common questions about working with us.
            </p>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-8">
            <LiquidAccordion
              items={accordionItems}
              defaultOpen={0}
              tone="light"
              sound={false}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
