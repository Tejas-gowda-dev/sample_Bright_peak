import { useState } from 'react';
import { Check } from 'lucide-react';
import type { NavTarget } from '../../data/siteData';
import type { NavigateOptions } from '../../hooks/useRouter';

export interface ImageHeroSectionProps {
  onNavigate?: (to: NavTarget, options?: NavigateOptions) => void;
}

const HERO_PHOTO = '/assets/aistudio/image-MAHe8N02yuU_12c9111e.png';

const HERO_DISCIPLINES = ['Web Development', 'SEO', 'Digital Growth'];

const HERO_BENEFITS = ['Mobile-first', 'SEO-ready', 'Custom-built'];

/**
 * Isolates the smartphone, laptop, developer, chair, and matte dark desk
 * from the 1680x944 studio asset while cleanly excluding the baked-in top
 * navbar (y < 120px), baked-in headline tail ("ites." extending to x=822px
 * above the laptop, y < 448px), and baked-in left copy/buttons/checks
 * (x < 665px, y < 826px).
 */
const STUDIO_PHOTO_CLIP =
  'polygon(74.0% 12.7%, 100% 12.7%, 100% 100%, 0% 100%, 0% 87.5%, 39.0% 87.5%, 39.0% 85.0%, 39.6% 85.0%, 39.6% 47.5%, 74.0% 47.5%)';

export function ImageHeroSection({ onNavigate }: ImageHeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const handleAuditClick = () => {
    const target = document.getElementById('quick-inquiry');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    onNavigate?.('/book-a-call');
  };

  const handleWorkClick = () => {
    onNavigate?.('/work');
  };

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative w-full bg-[#F4F8FB] text-[#081A33] pt-[82px] sm:pt-[96px] lg:pt-[98px] pb-1 sm:pb-2 px-3 sm:px-5 lg:px-6 overflow-x-clip"
    >
      <div className="relative isolate w-full max-w-[1680px] mx-auto bg-[#EEF5FA] rounded-[24px] sm:rounded-[28px] lg:rounded-[32px] border border-[#D5E2ED] pt-7 sm:pt-10 lg:pt-8 xl:pt-10 overflow-hidden">
        {/* Unified Stage: stacked flow on mobile/tablet, full-width 1680x824 frame on lg+ */}
        <div className="relative w-full lg:aspect-[1680/824]">
          {/* Desktop & Laptop Studio Photo (full width, baked-in navbar & text clipped away) */}
          {!imageFailed && (
            <img
              src={HERO_PHOTO}
              alt="Developer working on a responsive website displayed on a laptop and smartphone"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              onError={() => setImageFailed(true)}
              className="hidden lg:block pointer-events-none select-none absolute left-0 w-full max-w-none h-[114.56%]"
              style={{
                top: '-14.56%',
                clipPath: STUDIO_PHOTO_CLIP,
              }}
            />
          )}

          {/* Single Semantic Copy & Action Block Across All Viewports */}
          <div className="relative z-10 px-5 sm:px-8 lg:px-0 lg:h-full lg:flex lg:items-start lg:pt-[4.5%] xl:pt-[6.5%] lg:pl-8 xl:pl-14 2xl:pl-[70px]">
            <div className="max-w-[640px] lg:w-[37.5%] lg:max-w-[580px] lg:pr-2">
              {/* Unboxed inline service line */}
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] sm:text-[14px] lg:text-[12px] xl:text-[13.5px] 2xl:text-[15px] font-semibold text-[#056668] leading-snug mb-3.5 sm:mb-4 lg:mb-3 xl:mb-5">
                {HERO_DISCIPLINES.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2 whitespace-nowrap">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[#056668]">
                        •
                      </span>
                    )}
                    <span>{item}</span>
                  </span>
                ))}
              </p>

              {/* Single Primary H1 Headline */}
              <h1
                id="hero-heading"
                className="font-[Sora] font-extrabold text-[36px] min-[420px]:text-[40px] sm:text-[48px] md:text-[52px] lg:text-[34px] min-[1140px]:text-[40px] xl:text-[48px] 2xl:text-[58px] leading-[1.08] lg:leading-[1.06] text-[#081A33]"
              >
                <span className="block">We build websites</span>
                <span className="block text-[#056668] mt-1">
                  You grow your business
                </span>
              </h1>

              {/* Supporting Value Proposition */}
              <p className="mt-4 lg:mt-3.5 xl:mt-5 text-[16px] sm:text-[17px] lg:text-[14.5px] xl:text-[17px] 2xl:text-[18px] leading-[1.6] lg:leading-[1.58] text-[#334155] max-w-[480px] lg:max-w-[440px]">
                Professional websites that build trust, attract customers and generate enquiries.
              </p>

              {/* Primary & Secondary Actions */}
              <div className="mt-6 lg:mt-5 xl:mt-7 flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-3 lg:gap-2.5 xl:gap-3.5">
                <button
                  type="button"
                  onClick={handleAuditClick}
                  className="inline-flex items-center justify-center min-h-[46px] lg:min-h-[44px] px-6 lg:px-4 xl:px-6 py-3 lg:py-2.5 xl:py-3 rounded-[10px] bg-[#C24502] hover:bg-[#A63A02] text-white font-[Inter] font-semibold text-[15px] lg:text-[13.5px] xl:text-[15px] whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B8A9]"
                >
                  Get Free Website Audit
                </button>
                <button
                  type="button"
                  onClick={handleWorkClick}
                  className="inline-flex items-center justify-center min-h-[46px] lg:min-h-[44px] px-6 lg:px-4 xl:px-6 py-3 lg:py-2.5 xl:py-3 rounded-[10px] bg-[#EEF5FA] hover:bg-[#081A33] text-[#081A33] hover:text-white border-[1.5px] border-[#081A33] font-[Inter] font-semibold text-[15px] lg:text-[13.5px] xl:text-[15px] whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B8A9]"
                >
                  Explore Our Work
                </button>
              </div>

              {/* Compact Value Checks */}
              <div className="mt-5 lg:mt-4 xl:mt-6 flex flex-wrap items-center gap-x-5 lg:gap-x-4 xl:gap-x-6 gap-y-2 text-[14px] lg:text-[13px] xl:text-[14.5px] font-medium text-[#081A33]">
                {HERO_BENEFITS.map((benefit) => (
                  <span key={benefit} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <Check
                      className="w-4 h-4 text-[#056668] shrink-0"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Focused Crop (Smartphone + Laptop + Developer + Desk) */}
          {!imageFailed && (
            <div className="lg:hidden relative w-full mt-6 sm:mt-8 overflow-hidden">
              <div className="relative w-full" style={{ aspectRatio: '1015 / 824' }}>
                <img
                  src={HERO_PHOTO}
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setImageFailed(true)}
                  className="pointer-events-none select-none absolute max-w-none"
                  style={{
                    width: '165.52%',
                    height: '114.56%',
                    left: '-65.52%',
                    top: '-14.56%',
                    clipPath: STUDIO_PHOTO_CLIP,
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ImageHeroSection;
