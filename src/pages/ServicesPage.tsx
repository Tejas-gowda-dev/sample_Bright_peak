import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { SERVICES, getServiceRoute, type NavTarget } from '../data/siteData';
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

  return (
    <div className="pt-[88px] sage-mint-gradient text-[#081A33]">
      {/* Top Service Header & Capability Switcher */}
      <section className="pt-14 sm:pt-20 pb-12 sm:pb-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          {/* Interactive 8-Service Switcher Bar */}
          <div className="mb-10">
            <GlassSegmentedControl
              scrollable
              ariaLabel="BrightPeak Services"
              value={focusedService.id}
              onChange={(serviceId) => {
                setSelectedServiceId(serviceId);
                onNavigate(getServiceRoute(serviceId));
              }}
              items={SERVICES.map((service) => ({
                value: service.id,
                label: service.title,
              }))}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <ScrollRevealText
                key={`hero-title-${focusedService.id}`}
                as="h1"
                mode="reveal"
                reducedMotion={reducedMotion}
                text={detail.heroTitle.replace(/\.$/, '')}
                className="font-[Sora] text-3xl sm:text-5xl font-extrabold leading-[1.08] text-[#081A33]"
              />
              <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.6] text-[#334155] max-w-2xl">
                {detail.heroSubtitle}
              </p>
              {detail.trustNote && (
                <p className="mt-4 pt-3 text-sm font-medium text-[#081A33] max-w-2xl">
                  {detail.trustNote}
                </p>
              )}
            </div>

            <div className="lg:col-span-5">
              {focusedService.image ? (
                <figure>
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-[#EEF4F8] shadow-[0_14px_38px_-14px_rgba(8,26,51,0.12)]">
                    <img
                      src={focusedService.image}
                      alt={detail.imageDescription || focusedService.title}
                      decoding="async"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="mt-3 text-center text-xs sm:text-[13px] text-[#334155]">
                    {detail.imageDescription}
                  </figcaption>
                </figure>
              ) : (
                <TopicSceneIllustration
                  topicId={focusedService.id}
                  caption={detail.imageDescription}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="pb-20 sm:pb-28 sage-mint-gradient">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="rounded-[28px] bg-white border border-[#D5E2ED] px-6 sm:px-12 lg:px-16 py-12 sm:py-16 lg:py-20 shadow-[0_8px_32px_rgba(8,26,51,0.03)]">
            <div className="max-w-2xl mb-12 sm:mb-16">
              <h2 className="font-[Sora] text-3xl sm:text-[2.75rem] font-bold leading-[1.08] text-[#081A33]">
                {detail.whatWeDoTitle.replace(/\.$/, '')}
              </h2>
            </div>

            <div className="divide-y divide-[#D5E2ED]">
              {detail.offerings.map((offering) => {
                const isHighlighted = activeOfferingId === offering.id;
                return (
                  <div
                    key={offering.id}
                    onMouseEnter={() => setActiveOfferingId(offering.id)}
                    onFocus={() => setActiveOfferingId(offering.id)}
                    className={`group relative py-9 sm:py-11 transition-all duration-200 ${
                      isHighlighted
                        ? 'pl-5 sm:pl-7 border-l-[3px] border-l-[#00B8A9] bg-[#F4F8FB]'
                        : 'pl-0 sm:pl-2 border-l-[3px] border-l-transparent hover:pl-5 sm:hover:pl-7 hover:border-l-[#00B8A9]'
                    }`}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                      <div className="lg:col-span-5">
                        <h3 className="font-[Sora] text-xl sm:text-[1.6rem] font-bold text-[#081A33]">
                          {offering.title}
                        </h3>
                        <p className="mt-3 text-[16px] leading-[1.6] text-[#334155]">
                          {offering.description}
                        </p>
                      </div>

                      <div className="lg:col-span-7">
                        <p className="text-xs font-semibold text-[#081A33] mb-3.5">
                          Includes:
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                          {offering.includes.map((chip) => (
                            <span
                              key={chip}
                              className="inline-flex items-center px-3.5 py-2 rounded-lg border border-[#C5D5E4] bg-white text-[13px] font-medium text-[#081A33] group-hover:border-[#00B8A9]/60 transition-colors"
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

      {/* Interactive Website Blueprint Narrative (Shown on Website Design & Development) */}
      {focusedService.id === 'web-design-development' && (
        <WebsiteAnatomySection onNavigate={onNavigate} reducedMotion={reducedMotion} />
      )}

      {/* What Makes It Work */}
      <section className="py-20 sm:py-28 sage-mint-gradient text-[#081A33]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-14">
            <div className="lg:col-span-7">
              <h2 className="font-[Sora] text-3xl sm:text-[2.75rem] font-bold leading-[1.08] text-[#081A33]">
                {detail.pillarsTitle.replace(/\.$/, '')}
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pb-2">
              <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#334155]">
                {detail.pillarsSubtitle}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {detail.pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-2xl border border-[#D5E2ED] bg-white hover:border-[#00B8A9] p-7 sm:p-8 shadow-[0_6px_24px_rgba(8,26,51,0.03)] transition-colors duration-200"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#F4F8FB] text-[#00B8A9] mb-6"
                >
                  <Check className="w-4 h-4" strokeWidth={2.2} />
                </span>
                <h3 className="font-[Sora] text-lg sm:text-[1.25rem] font-bold text-[#081A33]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#334155]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 sm:py-28 sage-mint-gradient">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16">
            <div className="lg:col-span-7">
              <h2 className="font-[Sora] text-3xl sm:text-[2.75rem] font-bold leading-[1.08] text-[#081A33]">
                {detail.approachTitle.replace(/\.$/, '')}
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#334155]">
                {detail.approachIntro}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-7">
            {detail.approachSteps.map((item) => (
              <div key={item.step} className="rounded-2xl bg-white border border-[#D5E2ED] p-6">
                <h3 className="font-[Sora] text-lg sm:text-[1.2rem] font-bold text-[#081A33]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#334155]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Closing Purpose Statement + CTA Strip */}
          <div className="mt-14 pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <p className="text-[16px] leading-[1.6] font-medium text-[#081A33]">
              {detail.approachClosing}
            </p>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <GlassButton
                tone="orange"
                onClick={() => onNavigate('#quick-inquiry', { service: focusedService.title })}
              >
                <span>Get a Free Audit</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/glass:translate-x-0.5" />
              </GlassButton>
              <GlassButton
                as="a"
                tone="whatsapp"
                href={buildWhatsAppHref(
                  `Hello BrightPeak, I would like to discuss ${focusedService.title} for our business.`
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 text-white" />
              </GlassButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
