import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, EASE_PEAK } from '../animations/gsapSetup';
import { SERVICES, type NavTarget } from '../data/siteData';
import { SERVICE_DEEP_DIVES } from '../data/serviceDetails';
import { buildWhatsAppHref } from '../utils/contact';
import { ScrollRevealText } from '../components/ScrollRevealText';
import { TopicSceneIllustration } from '../components/TopicSceneIllustration';
import { WebsiteAnatomySection } from '../components/sections/WebsiteAnatomySection';
import { GlassButton } from '../components/ui/GlassButton';
import { GlassSegmentedControl } from '../components/ui/GlassSegmentedControl';

interface ServicesPageProps {
  initialService?: string;
  onNavigate: (to: NavTarget, options?: { service?: string }) => void;
  reducedMotion: boolean;
}

function resolveServiceId(input?: string): string {
  if (!input) return SERVICES[0].id;
  const match = SERVICES.find(
    (s) => s.id === input || s.title.toLowerCase() === input.toLowerCase()
  );
  return match ? match.id : SERVICES[0].id;
}

export function ServicesPage({ initialService, onNavigate, reducedMotion }: ServicesPageProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(() =>
    resolveServiceId(initialService)
  );
  const [activeOfferingId, setActiveOfferingId] = useState<string>('');
  const pageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialService) {
      setSelectedServiceId(resolveServiceId(initialService));
    }
  }, [initialService]);

  const focusedService = SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];
  const detail = SERVICE_DEEP_DIVES[focusedService.id] ?? SERVICE_DEEP_DIVES['web-design-development'];

  useEffect(() => {
    setActiveOfferingId(detail.offerings[0]?.id ?? '');
  }, [detail]);

  useGSAP(
    () => {
      if (reducedMotion || !pageRef.current) return;

      gsap.from('.svc-hero-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
      });

      gsap.from('.svc-offering-row', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.svc-offerings-shell',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.svc-pillar-card', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.svc-pillars-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.svc-approach-step', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.svc-approach-grid',
          start: 'top 84%',
          once: true,
        },
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
    { scope: pageRef, dependencies: [reducedMotion, focusedService.id] }
  );

  return (
    <div ref={pageRef} className="pt-[88px] bg-white text-[#011E25]">
      {/* Top Service Header & Capability Switcher */}
      <section className="pt-14 sm:pt-20 pb-12 sm:pb-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          {/* Interactive 6-Service Frosted Glass Switcher Bar */}
          <div className="svc-hero-reveal mb-10">
            <GlassSegmentedControl
              scrollable
              ariaLabel="BrightPeak Services"
              value={focusedService.id}
              onChange={setSelectedServiceId}
              items={SERVICES.map((service) => ({
                value: service.id,
                prefix: service.index,
                label: service.title,
              }))}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="svc-hero-reveal text-xs font-semibold tracking-[0.14em] uppercase text-[#02998D] mb-4">
                {detail.heroEyebrow}
              </p>
              <ScrollRevealText
                key={`hero-title-${focusedService.id}`}
                as="h1"
                mode="reveal"
                reducedMotion={reducedMotion}
                text={detail.heroTitle}
                className="font-[Sora] text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#011E25]"
              />
              <p className="svc-hero-reveal mt-5 text-base sm:text-lg leading-relaxed text-[#607471] max-w-2xl">
                {detail.heroSubtitle}
              </p>
              {detail.trustNote && (
                <p className="svc-hero-reveal mt-4 pt-3 border-t border-[#DCE8E4] text-sm font-medium text-[#011E25] max-w-2xl">
                  {detail.trustNote}
                </p>
              )}
            </div>

            <div className="svc-hero-reveal lg:col-span-5">
              <TopicSceneIllustration
                topicId={focusedService.id}
                caption={detail.imageDescription}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 01: WHAT WE DO — White Elevated Solutions Card (Matches Screenshots 3 & 4) */}
      <section className="pb-20 sm:pb-28 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="svc-offerings-shell rounded-[28px] bg-white border border-[#DCE8E4] px-6 sm:px-12 lg:px-16 py-12 sm:py-16 lg:py-20 shadow-[0_8px_32px_rgba(1,30,37,0.03)]">
            {/* Eyebrow + Accent Bar + Heading */}
            <div className="max-w-2xl mb-12 sm:mb-16">
              <div className="inline-flex flex-col items-start">
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#011E25]">
                  {detail.whatWeDoEyebrow}
                </span>
                <span className="mt-2 h-[2px] w-10 bg-[#02998D]" aria-hidden="true" />
              </div>
              <h2 className="mt-6 font-[Sora] text-3xl sm:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.08] text-[#011E25]">
                {detail.whatWeDoTitle}
              </h2>
            </div>

            {/* Structured Offerings List with Left Accent Bar & Rectangular Includes Chips */}
            <div className="divide-y divide-[#DCE8E4] border-t border-b border-[#DCE8E4]">
              {detail.offerings.map((offering) => {
                const isHighlighted = activeOfferingId === offering.id;
                return (
                  <div
                    key={offering.id}
                    onMouseEnter={() => setActiveOfferingId(offering.id)}
                    onFocus={() => setActiveOfferingId(offering.id)}
                    className={`svc-offering-row group relative py-9 sm:py-11 transition-all duration-200 ${
                      isHighlighted
                        ? 'pl-5 sm:pl-7 border-l-[3px] border-l-[#02998D] bg-[#F2F8F6]/35'
                        : 'pl-0 sm:pl-2 border-l-[3px] border-l-transparent hover:pl-5 sm:hover:pl-7 hover:border-l-[#02998D]'
                    }`}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                      {/* Left: Title & Description */}
                      <div className="lg:col-span-5">
                        <h3 className="font-[Sora] text-xl sm:text-[1.6rem] font-semibold tracking-[-0.02em] text-[#011E25]">
                          {offering.title}
                        </h3>
                        <p className="mt-3 text-[15px] leading-[1.68] text-[#607471]">
                          {offering.description}
                        </p>
                      </div>

                      {/* Right: Includes Capability Tags */}
                      <div className="lg:col-span-7">
                        <p className="font-[Sora] text-xs font-semibold text-[#011E25] mb-3.5">
                          Includes:
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                          {offering.includes.map((chip) => (
                            <span
                              key={chip}
                              className="inline-flex items-center px-3.5 py-2 rounded-lg border border-[#C6DBD5] bg-white text-[13px] font-medium text-[#011E25] group-hover:border-[#02998D]/60 transition-colors"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Website Blueprint Narrative (Shown on Web Design & Web Development) */}
      {focusedService.id === 'web-design-development' && (
        <WebsiteAnatomySection onNavigate={onNavigate} reducedMotion={reducedMotion} />
      )}

      {/* SECTION 02: WHAT MAKES A WEBSITE WORK — Clean Light Ground 3x2 Pillars */}
      <section className="py-20 sm:py-28 bg-white text-[#011E25] border-t border-b border-[#DCE8E4]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-14">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-col items-start">
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#02998D]">
                  {detail.pillarsEyebrow}
                </span>
                <span className="mt-2 h-[2px] w-10 bg-[#02998D]" aria-hidden="true" />
              </div>
              <h2 className="mt-6 font-[Sora] text-3xl sm:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.08] text-[#011E25]">
                {detail.pillarsTitle}
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pb-2">
              <p className="text-base sm:text-lg leading-relaxed text-[#607471]">
                {detail.pillarsSubtitle}
              </p>
            </div>
          </div>

          <div className="svc-pillars-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {detail.pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="svc-pillar-card rounded-2xl border border-[#DCE8E4] bg-white hover:border-[#02998D] p-7 sm:p-8 shadow-[0_6px_24px_rgba(1,30,37,0.03)] transition-colors duration-200"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#02998D]/40 bg-[#F2F8F6] text-[#02998D] mb-6"
                >
                  <Check className="w-4 h-4" strokeWidth={2.2} />
                </span>
                <h3 className="font-[Sora] text-lg sm:text-[1.25rem] font-semibold tracking-[-0.015em] text-[#011E25]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.68] text-[#607471]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03: OUR APPROACH — 4-Step Connected Timeline (Matches Screenshot 2) */}
      <section className="py-20 sm:py-28 bg-white border-b border-[#DCE8E4]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-col items-start">
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#011E25]">
                  {detail.approachEyebrow}
                </span>
                <span className="mt-2 h-[2px] w-10 bg-[#02998D]" aria-hidden="true" />
              </div>
              <h2 className="mt-6 font-[Sora] text-3xl sm:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.08] text-[#011E25]">
                {detail.approachTitle}
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-base sm:text-lg leading-relaxed text-[#354E52]">
                {detail.approachIntro}
              </p>
            </div>
          </div>

          {/* 4-Step Horizontal Connected Timeline */}
          <div className="svc-approach-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-7">
            {detail.approachSteps.map((item, idx) => {
              const isFinalStep = idx === detail.approachSteps.length - 1;
              return (
                <div key={item.step} className="svc-approach-step relative">
                  {/* Numbered Circle + Connecting Horizontal Line */}
                  <div className="flex items-center gap-3 mb-7">
                    <span
                      className={`inline-flex items-center justify-center w-11 h-11 rounded-full font-[Sora] text-xs font-semibold tabular-nums shrink-0 ${
                        isFinalStep
                          ? 'bg-[#02998D] text-white shadow-[0_6px_18px_rgba(2,153,141,0.28)]'
                          : 'bg-[#011E25] text-[#F2F8F6]'
                      }`}
                    >
                      {item.step}
                    </span>
                    <div className="relative flex-1 h-[1.5px] bg-[#C6DBD5]">
                      {idx === 2 && (
                        <span
                          aria-hidden="true"
                          className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-[3px] rounded-full bg-[#02998D]"
                        />
                      )}
                    </div>
                  </div>

                  <h3 className="font-[Sora] text-lg sm:text-[1.25rem] font-semibold tracking-[-0.015em] text-[#011E25]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.68] text-[#607471]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Closing Purpose Statement + CTA Strip */}
          <div className="mt-14 pt-8 border-t border-[#DCE8E4] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <p className="text-[15px] sm:text-base font-medium text-[#011E25]">
              {detail.approachClosing}
            </p>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <GlassButton
                tone="teal"
                onClick={() => onNavigate('#quick-inquiry', { service: focusedService.title })}
              >
                <span>Book a Free Exploration Call</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/glass:translate-x-0.5" />
              </GlassButton>
              <GlassButton
                as="a"
                tone="light"
                href={buildWhatsAppHref(
                  `Hello BrightPeak, I would like to discuss ${focusedService.title} for our business.`
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 text-[#02998D]" />
              </GlassButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
