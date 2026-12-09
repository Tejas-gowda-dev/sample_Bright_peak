import type { ComponentType } from 'react';
import { useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  LayoutTemplate,
  Megaphone,
  Search,
  Share2,
  Target,
} from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_PEAK } from '../../animations/gsapSetup';
import { SERVICES, type NavTarget } from '../../data/siteData';
import { AnimatedIcon3D } from '../AnimatedIcon3D';
import { ScrollRevealText } from '../ScrollRevealText';
import { GlassButton } from '../ui/GlassButton';

interface ServicesSectionProps {
  onNavigate: (to: NavTarget, options?: { service?: string }) => void;
  reducedMotion: boolean;
}

const SERVICE_ICONS: Record<string, ComponentType<{ className?: string; strokeWidth?: number }>> = {
  'web-design-development': LayoutTemplate,
  seo: Search,
  'social-media-marketing': Share2,
  'lead-generation': Target,
  'ads-management': Megaphone,
};

export function ServicesSection({ onNavigate, reducedMotion }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [focusedId, setFocusedId] = useState<string>(SERVICES[0].id);

  const activeService = SERVICES.find((s) => s.id === focusedId) ?? SERVICES[0];
  const ActiveIcon = SERVICE_ICONS[activeService.id] ?? LayoutTemplate;

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.svc-deck-card', {
        y: 44,
        rotateX: 10,
        scale: 0.97,
        opacity: 0,
        duration: 0.78,
        stagger: 0.09,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.services-deck-grid',
          start: 'top 82%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="scroll-mt-28 bg-white text-[#011E25] py-24 sm:py-32 border-b border-[#DCE8E4]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky Left Architectural Spotlight Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-xs font-medium text-[#02998D] mb-3">02. Core Services</p>
            <ScrollRevealText
              id="services-heading"
              as="h2"
              mode="reveal"
              reducedMotion={reducedMotion}
              text="Five clear services to build your website, grow your audience, and bring in customers."
              className="font-[Sora] text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#011E25]"
            />
            <p className="mt-4 text-[15px] leading-relaxed text-[#607471]">
              Select any service to see what is included in plain language and how it helps turn
              everyday visitors into real inquiries.
            </p>

            {/* Live Service Spotlight Card */}
            <div className="mt-8 rounded-2xl bg-white border border-[#DCE8E4] p-6">
              <div className="flex items-center gap-4">
                <AnimatedIcon3D
                  icon={ActiveIcon}
                  theme="teal"
                  size="md"
                  reducedMotion={reducedMotion}
                />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#02998D] tabular-nums">
                    {activeService.index} Active Focus
                  </p>
                  <h3 className="font-[Sora] text-base font-semibold text-[#011E25] truncate">
                    {activeService.title}
                  </h3>
                </div>
              </div>

              <ul className="mt-5 pt-4 border-t border-[#DCE8E4] space-y-2 text-xs text-[#011E25]">
                {activeService.deliverables.map((item) => (
                  <li key={item} className="leading-snug">
                    · {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <GlassButton
                  tone="teal"
                  size="sm"
                  onClick={() => onNavigate('#quick-inquiry', { service: activeService.title })}
                >
                  <span>Book Exploration Call</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/glass:translate-x-0.5" />
                </GlassButton>
                <GlassButton
                  as="a"
                  tone="light"
                  size="sm"
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services');
                  }}
                >
                  <span>All Services</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#02998D]" />
                </GlassButton>
              </div>
            </div>
          </div>

          {/* Right Staggered 2-Column 3D Icon Card Matrix */}
          <div className="services-deck-grid scroll-3d-wrap lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SERVICES.map((service, idx) => {
              const IconComp = SERVICE_ICONS[service.id] ?? LayoutTemplate;
              const isSelected = service.id === activeService.id;
              const staggeredOffset = idx % 2 === 1 ? 'sm:translate-y-7' : '';

              return (
                <article
                  key={service.id}
                  onMouseEnter={() => setFocusedId(service.id)}
                  onFocus={() => setFocusedId(service.id)}
                  className={`svc-deck-card group flex flex-col justify-between rounded-2xl border p-7 transition-all duration-200 ease-peak ${staggeredOffset} ${
                    isSelected
                      ? 'bg-white border-[#02998D] shadow-[0_10px_28px_rgba(1,30,37,0.06)]'
                      : 'bg-white border-[#DCE8E4] hover:border-[#02998D]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <AnimatedIcon3D
                        icon={IconComp}
                        theme={isSelected ? 'teal' : 'light'}
                        size="md"
                        floatDelay={idx * 0.45}
                        reducedMotion={reducedMotion}
                      />
                      <span className="font-[Sora] text-xs font-semibold tabular-nums text-[#02998D]">
                        {service.index}
                      </span>
                    </div>

                    <p className="text-xs text-[#607471] mb-2">{service.engagementFormat}</p>

                    <h3 className="font-[Sora] text-xl font-semibold tracking-tight text-[#011E25] group-hover:text-[#02998D] transition-colors">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#607471]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-[#DCE8E4] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('/services', { service: service.title })}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#02998D] hover:text-[#011E25] transition-colors cursor-pointer"
                    >
                      <span>See full details</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('#quick-inquiry', { service: service.title })}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#607471] hover:text-[#011E25] transition-colors cursor-pointer"
                    >
                      <span>Book a call</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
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
