import type { ComponentType } from 'react';
import { useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  LayoutTemplate,
  Megaphone,
  Search,
  ServerCog,
  Target,
} from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_PEAK } from '../../animations/gsapSetup';
import { SERVICES, type NavTarget } from '../../data/siteData';
import { AnimatedIcon3D } from '../AnimatedIcon3D';
import { ScrollRevealText } from '../ScrollRevealText';
import { TopicSceneIllustration } from '../TopicSceneIllustration';
import { GlassButton } from '../ui/GlassButton';
import { cn } from '../../lib/utils';

interface ServicesSectionProps {
  onNavigate: (to: NavTarget, options?: { service?: string }) => void;
  reducedMotion: boolean;
}

const SERVICE_ICONS: Record<string, ComponentType<{ className?: string; strokeWidth?: number }>> = {
  'web-design-development': LayoutTemplate,
  seo: Search,
  'ads-management': Megaphone,
  'digital-support': ServerCog,
};

export function ServicesSection({ onNavigate, reducedMotion }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  // Start with all cards collapsed so only the headline, description, and one button show initially
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Directional scroll entrance: 2 cards from the left, 2 cards from the right
  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.svc-card-left', {
        x: -48,
        y: 20,
        opacity: 0,
        duration: 0.78,
        stagger: 0.12,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.services-4card-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.svc-card-right', {
        x: 48,
        y: 20,
        opacity: 0,
        duration: 0.78,
        stagger: 0.12,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.services-4card-grid',
          start: 'top 84%',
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
      className="scroll-mt-28 bg-white text-[#011E25] py-20 sm:py-28 border-b border-[#DCE8E4] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Centered Editorial Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto pb-12 border-b border-[#DCE8E4]">
          <p className="text-xs sm:text-sm font-semibold text-[#02998D] mb-3">
            04. Core Services · End-to-End Under One Roof
          </p>
          <ScrollRevealText
            id="services-heading"
            as="h2"
            mode="reveal"
            reducedMotion={reducedMotion}
            text="Four connected capabilities built to win trust and bring qualified customers."
            className="font-[Sora] text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] leading-[1.16] text-[#011E25]"
          />
          <p className="mt-4 text-sm sm:text-[15.5px] leading-relaxed text-[#526865] max-w-2xl">
            Every capability is engineered for mobile-first speed, 100% client ownership, and direct
            WhatsApp and phone call inquiries. Tap any service button below to inspect what is
            included.
          </p>
        </div>

        {/* 4 Elevated Service Cards: Cards 01 & 02 enter from Left, Cards 03 & 04 enter from Right */}
        <div className="services-4card-grid scroll-3d-wrap mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
          {SERVICES.map((service, idx) => {
            const IconComp = SERVICE_ICONS[service.id] ?? LayoutTemplate;
            const isExpanded = Boolean(expandedIds[service.id]);
            const entranceClass = idx < 2 ? 'svc-card-left' : 'svc-card-right';
            const panelId = `service-expand-${service.id}`;

            return (
              <article
                key={service.id}
                className={cn(
                  entranceClass,
                  'group relative flex flex-col justify-between rounded-[24px] bg-white border transition-all duration-200 ease-peak p-5 sm:p-8',
                  isExpanded
                    ? 'border-[#02998D] shadow-[0_18px_46px_-12px_rgba(1,30,37,0.1)]'
                    : 'border-[#DCE8E4] hover:border-[#02998D] shadow-[0_10px_28px_-10px_rgba(1,30,37,0.05)]'
                )}
              >
                <div>
                  {/* 3D Icon + Service Title */}
                  <div className="flex items-center gap-3.5 mb-5">
                    <AnimatedIcon3D
                      icon={IconComp}
                      theme={isExpanded ? 'teal' : 'light'}
                      size="md"
                      floatDelay={idx * 0.4}
                      reducedMotion={reducedMotion}
                    />
                    <div className="min-w-0">
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#02998D]">
                        {service.index} CORE CAPABILITY
                      </span>
                      <h3 className="font-[Sora] text-lg sm:text-2xl font-semibold tracking-tight text-[#011E25] leading-snug">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  {/* Mini-UI 3D/Glassmorphic Preview */}
                  <TopicSceneIllustration
                    topicId={service.id}
                    caption={service.engagementFormat}
                    className="mb-5"
                  />

                  {/* Always Visible: Headline + Description */}
                  <h4 className="font-[Sora] text-base sm:text-lg font-semibold text-[#011E25] leading-snug">
                    {service.headline}
                  </h4>

                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#526865]">
                    {service.description}
                  </p>
                </div>

                {/* Single Button to Expose or Hide the Rest of the Content */}
                <div className="mt-6">
                  <GlassButton
                    tone={isExpanded ? 'light' : 'teal'}
                    size="md"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => toggleExpand(service.id)}
                    className="w-full"
                  >
                    <span>
                      {isExpanded ? 'Hide Included Details' : 'View What You Get & Details'}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0" />
                    )}
                  </GlassButton>
                </div>

                {/* Exposed Content Panel (Shown Only After Clicking the Button) */}
                {isExpanded && (
                  <div
                    id={panelId}
                    className="mt-5 pt-5 border-t border-[#DCE8E4] space-y-5 animate-[fadeIn_180ms_cubic-bezier(0.16,1,0.3,1)]"
                  >
                    {/* Key Deliverables */}
                    <div>
                      <p className="font-[Sora] text-xs font-semibold text-[#011E25] mb-2.5">
                        What You Get:
                      </p>
                      <ul className="space-y-2 text-xs sm:text-[13.5px] text-[#011E25]">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2 leading-snug">
                            <CheckCircle2 className="w-4 h-4 text-[#02998D] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {service.note && (
                      <p className="text-xs leading-relaxed text-[#526865] bg-[#F2F8F6] rounded-xl p-3 border border-[#DCE8E4]">
                        {service.note}
                      </p>
                    )}

                    {/* Timeline, Outcome & Included Modules */}
                    <div className="rounded-2xl bg-[#F7FBFA] border border-[#DCE8E4] p-4 space-y-3.5 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-xl bg-white border border-[#DCE8E4] p-3">
                          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#02998D]">
                            <Clock className="w-3.5 h-3.5" />
                            <span>TYPICAL TIMELINE</span>
                          </p>
                          <p className="mt-1 text-[#011E25] font-medium leading-snug">
                            {service.expandedDetails.timeline}
                          </p>
                        </div>

                        <div className="rounded-xl bg-white border border-[#DCE8E4] p-3">
                          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#02998D]">
                            <Target className="w-3.5 h-3.5" />
                            <span>TARGET OUTCOME</span>
                          </p>
                          <p className="mt-1 text-[#011E25] font-medium leading-snug">
                            {service.expandedDetails.keyOutcome}
                          </p>
                        </div>
                      </div>

                      <div>
                        <p className="font-[Sora] font-semibold text-[#011E25] mb-1.5">
                          Included Execution Modules:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[#354E52]">
                          {service.expandedDetails.includedModules.map((mod) => (
                            <div key={mod} className="flex items-center gap-1.5">
                              <span className="text-[#02998D] font-bold">·</span>
                              <span>{mod}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Exposed Action Links */}
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                      <GlassButton
                        tone="teal"
                        size="sm"
                        onClick={() => onNavigate('#quick-inquiry', { service: service.title })}
                      >
                        <span>Get Free Audit for {service.title.split(' ')[0]}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </GlassButton>

                      <GlassButton
                        tone="water"
                        size="sm"
                        onClick={() => onNavigate('/services', { service: service.title })}
                      >
                        <span>Full Service Page</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#02998D]" />
                      </GlassButton>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
