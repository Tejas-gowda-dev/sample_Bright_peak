import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CAPABILITY_PREVIEWS,
  type CapabilityPreview,
  type NavTarget,
} from '../../data/siteData';
import type { NavigateOptions } from '../../hooks/useRouter';
import { EditorialImage } from '../EditorialImage';
import { ScrollRevealText } from '../ScrollRevealText';
import { GlassButton } from '../ui/GlassButton';

interface PortfolioSectionProps {
  onSelectPreview: (preview: CapabilityPreview) => void;
  onNavigate: (to: NavTarget, options?: NavigateOptions) => void;
  reducedMotion: boolean;
}

export function PortfolioSection({
  onSelectPreview,
  onNavigate,
  reducedMotion,
}: PortfolioSectionProps) {
  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="scroll-mt-28 bg-[#081A33] text-[#F4F8FB] py-24 sm:py-32"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-14">
          <div className="max-w-2xl">
            <ScrollRevealText
              id="portfolio-heading"
              as="h2"
              mode="reveal"
              reducedMotion={reducedMotion}
              text="Portfolio"
              className="font-[Sora] text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.14] text-[#F4F8FB]"
            />
            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.6] text-[#7FE0D6] max-w-xl">
              Explore selected digital architectures across Website Development, UI/UX Design,
              eCommerce Solutions, and SEO &amp; Digital Marketing. Select any project to inspect
              deliverables and technical stack.
            </p>
          </div>

          <div className="shrink-0">
            <GlassButton tone="teal" size="md" onClick={() => onNavigate('/work')}>
              <span>Explore Full Portfolio</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </GlassButton>
          </div>
        </div>

        {/* 2x2 Architectural Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-9">
          {CAPABILITY_PREVIEWS.map((preview) => (
            <article
              key={preview.id}
              className="group flex flex-col justify-between rounded-[24px] bg-[#0E2547] border border-[#7FE0D6]/25 hover:border-[#00B8A9] overflow-hidden transition-colors duration-200"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectPreview(preview)}
                  className="block w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B8A9]"
                  aria-label={`Inspect ${preview.title}`}
                >
                  <div className="overflow-hidden bg-[#081A33]">
                    <EditorialImage
                      src={preview.image}
                      alt={preview.imageAlt}
                      aspectClass="aspect-[16/10]"
                      fallbackTitle={preview.title}
                      className="transition-transform duration-500 ease-peak group-hover:scale-[1.03]"
                    />
                  </div>
                </button>

                <div className="p-6 sm:p-8">
                  <p className="text-xs font-medium text-[#7FE0D6]">
                    {preview.relatedService}
                  </p>
                  <h3 className="mt-2 font-[Sora] text-xl sm:text-2xl font-bold leading-snug text-[#F4F8FB]">
                    {preview.title}
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.6] text-[#CBD5E1]">
                    {preview.summary}
                  </p>

                  {/* Clean Plain-Text Stack Line (No Pill Badges) */}
                  <p className="mt-5 text-xs font-medium text-[#7FE0D6]">
                    {preview.stack.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onSelectPreview(preview)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#F4F8FB] hover:text-[#7FE0D6] transition-colors cursor-pointer"
                >
                  <span>Inspect Blueprint</span>
                  <ArrowUpRight className="w-4 h-4 text-[#00B8A9]" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate('#quick-inquiry', { service: preview.relatedService })
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7FE0D6] hover:text-white transition-colors cursor-pointer"
                >
                  <span>Build Similar</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#00B8A9]" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
