import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CAPABILITY_CATEGORIES,
  CAPABILITY_PREVIEWS,
  type CapabilityCategory,
  type CapabilityPreview,
  type NavTarget,
} from '../data/siteData';
import { EditorialImage } from '../components/EditorialImage';
import { GlassSegmentedControl } from '../components/ui/GlassSegmentedControl';

interface WorkPageProps {
  onSelectPreview: (preview: CapabilityPreview) => void;
  onNavigate: (to: NavTarget, options?: { service?: string }) => void;
  reducedMotion: boolean;
}

export function WorkPage({ onSelectPreview, onNavigate }: WorkPageProps) {
  const [activeCategory, setActiveCategory] = useState<CapabilityCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? CAPABILITY_PREVIEWS
      : CAPABILITY_PREVIEWS.filter((item) => item.category === activeCategory);

  return (
    <div className="pt-[88px] sage-mint-gradient text-[#011E25]">
      <section className="py-20 sm:py-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <h1 className="font-[Sora] text-4xl sm:text-5xl font-semibold leading-[1.08] max-w-3xl">
            Architectural previews of the systems BrightPeak designs and ships
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#607471] max-w-2xl">
            Each preview below documents a concrete website, SEO, paid ad, or hosting architecture,
            deliverable scope, and reference stack.
          </p>

          <div className="mt-9">
            <GlassSegmentedControl
              items={CAPABILITY_CATEGORIES}
              value={activeCategory}
              onChange={setActiveCategory}
              ariaLabel="Filter capability previews"
            />
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 sage-mint-gradient">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((preview) => (
              <article
                key={preview.id}
                className="group rounded-2xl border border-[#DCE8E4] bg-white overflow-hidden flex flex-col justify-between transition-colors hover:border-[#02998D]"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectPreview(preview)}
                    className="block w-full text-left cursor-pointer"
                  >
                    <EditorialImage
                      src={preview.image}
                      alt={preview.imageAlt}
                      aspectClass="aspect-[16/9]"
                      fallbackTitle={preview.title}
                    />
                  </button>

                  <div className="p-7">
                    <p className="text-xs font-medium text-[#02998D] mb-3">{preview.scopeLabel}</p>

                    <h2 className="font-[Sora] text-2xl font-semibold text-[#011E25]">
                      {preview.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#607471]">
                      {preview.architectureOverview}
                    </p>
                  </div>
                </div>

                <div className="px-7 pb-7 pt-4 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#607471]">{preview.stack.join(' · ')}</span>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectPreview(preview)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#011E25] hover:text-[#02998D] cursor-pointer"
                    >
                      <span>Inspect Blueprint</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('#quick-inquiry', { service: preview.relatedService })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#02998D] hover:text-[#017D75] cursor-pointer"
                    >
                      <span>Start Similar</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
