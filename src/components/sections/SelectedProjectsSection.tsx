import type { ComponentType } from 'react';
import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Cpu,
  LayoutTemplate,
  Megaphone,
  Workflow,
} from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_PEAK } from '../../animations/gsapSetup';
import {
  CAPABILITY_CATEGORIES,
  CAPABILITY_PREVIEWS,
  type CapabilityCategory,
  type CapabilityPreview,
  type RoutePath,
} from '../../data/siteData';
import { EditorialImage } from '../EditorialImage';
import { AnimatedIcon3D } from '../AnimatedIcon3D';
import { ScrollRevealText } from '../ScrollRevealText';
import { GlassButton } from '../ui/GlassButton';
import { GlassSegmentedControl } from '../ui/GlassSegmentedControl';

interface SelectedProjectsSectionProps {
  onSelectPreview: (preview: CapabilityPreview) => void;
  onNavigate: (to: RoutePath) => void;
  reducedMotion: boolean;
}

const CATEGORY_ICONS: Record<
  Exclude<CapabilityCategory, 'All'>,
  ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  'Web & Digital': LayoutTemplate,
  'Product & Tech': Cpu,
  'Branding & Growth': Megaphone,
  'Automation & Systems': Workflow,
};

export function SelectedProjectsSection({
  onSelectPreview,
  onNavigate,
  reducedMotion,
}: SelectedProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CapabilityCategory>('All');
  const sectionRef = useRef<HTMLElement | null>(null);

  const filtered =
    activeCategory === 'All'
      ? CAPABILITY_PREVIEWS
      : CAPABILITY_PREVIEWS.filter((item) => item.category === activeCategory);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.showcase-card', {
        y: 44,
        rotateX: 8,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.showcase-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.showcase-img-mask', {
        clipPath: 'inset(10% 0% 10% 0%)',
        duration: 0.9,
        stagger: 0.12,
        ease: EASE_PEAK,
        clearProps: 'clipPath',
        scrollTrigger: {
          trigger: '.showcase-grid',
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion, activeCategory] }
  );

  return (
    <section
      id="selected-projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="bg-white text-[#011E25] py-24 sm:py-32 border-b border-[#DCE8E4]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Centered Editorial Header + Filter Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#DCE8E4]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#02998D] mb-3">
              04. Selected Projects · Capability Previews
            </p>
            <ScrollRevealText
              id="projects-heading"
              as="h2"
              mode="reveal"
              reducedMotion={reducedMotion}
              text="Architectural blueprints across web, 3D, commerce, and systems."
              className="font-[Sora] text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#011E25]"
            />
            <p className="mt-3.5 text-sm leading-relaxed text-[#607471]">
              Each showcase inspects a real BrightPeak engineering blueprint—transparent scope and
              architecture with zero invented client claims.
            </p>
          </div>

          <GlassButton
            as="a"
            tone="light"
            size="sm"
            href="/work"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/work');
            }}
          >
            <span>Explore All Blueprints</span>
            <ArrowUpRight className="w-4 h-4 text-[#02998D]" />
          </GlassButton>
        </div>

        {/* Interactive Frosted Glass Category Segmented Control */}
        <div className="mt-8">
          <GlassSegmentedControl
            items={CAPABILITY_CATEGORIES}
            value={activeCategory}
            onChange={setActiveCategory}
            ariaLabel="Filter capability previews"
          />
        </div>

        {/* 2-Column Staggered Editorial Showcase Grid */}
        <div className="showcase-grid scroll-3d-wrap mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((preview, idx) => {
            const CatIcon = CATEGORY_ICONS[preview.category] ?? LayoutTemplate;
            const offsetClass = idx % 2 === 1 ? 'md:translate-y-8' : '';

            return (
              <article
                key={preview.id}
                className={`showcase-card group rounded-2xl bg-white border border-[#DCE8E4] hover:border-[#02998D] overflow-hidden transition-colors duration-200 ${offsetClass}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectPreview(preview)}
                  className="text-left flex flex-col h-full w-full cursor-pointer focus-visible:outline-none"
                >
                  <div className="showcase-img-mask reveal-mask relative overflow-hidden">
                    <div className="transition-transform duration-500 ease-peak group-hover:scale-[1.03]">
                      <EditorialImage
                        src={preview.image}
                        alt={preview.imageAlt}
                        aspectClass="aspect-[16/10]"
                        fallbackTitle={preview.title}
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#011E25]/80 via-[#011E25]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex items-center justify-center p-5">
                      <GlassButton as="span" size="sm">
                        <span>Inspect Architecture</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#38D3C4]" />
                      </GlassButton>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-5">
                        <div className="flex items-center gap-2 text-xs text-[#607471]">
                          <span className="font-[Sora] font-semibold tabular-nums text-[#02998D]">
                            {preview.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{preview.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>Blueprint</span>
                        </div>
                        <AnimatedIcon3D
                          icon={CatIcon}
                          theme="light"
                          size="sm"
                          floatDelay={idx * 0.5}
                          reducedMotion={reducedMotion}
                        />
                      </div>

                      <h3 className="font-[Sora] text-xl sm:text-2xl font-semibold tracking-tight text-[#011E25] group-hover:text-[#02998D] transition-colors">
                        {preview.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#607471]">
                        {preview.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#DCE8E4] flex items-center justify-between gap-4 text-xs">
                      <span className="text-[#607471] truncate">
                        {preview.stack.slice(0, 3).join(' · ')}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#011E25] group-hover:text-[#02998D] whitespace-nowrap shrink-0">
                        <span>Open Blueprint</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {/* Frosted Light Preview Reveal Strip with Centered Glass Pill CTA */}
        <div className="mt-16 relative rounded-2xl overflow-hidden bg-white/75 backdrop-blur-md border border-[#DCE8E4] px-6 py-10 sm:py-12 flex flex-col items-center justify-center text-center shadow-[0_14px_38px_rgba(1,30,37,0.05)]">
          <img
            src={CAPABILITY_PREVIEWS[0].image}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.1] blur-xl scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/75 via-white/85 to-white/95"
          />
          <div className="relative z-10 flex flex-col items-center">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#02998D] mb-4">
              Full Capability Catalog
            </p>
            <GlassButton
              as="a"
              tone="light"
              href="/work"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/work');
              }}
            >
              <span>Explore all blueprints</span>
              <ChevronDown className="w-4 h-4 -rotate-90 text-[#02998D] transition-transform duration-200 group-hover/glass:translate-x-0.5" />
            </GlassButton>
          </div>
        </div>
      </div>
    </section>
  );
}
