import { useState } from 'react';
import type { NavTarget } from '../../data/siteData';
import type { NavigateOptions } from '../../hooks/useRouter';

export interface ImageHeroSectionProps {
  onNavigate?: (to: NavTarget, options?: NavigateOptions) => void;
}

const HERO_SUBJECT_IMAGE = '/assets/aistudio/hero_subject_clean.webp';

export function ImageHeroSection(_props: ImageHeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="hero-sage-gradient relative isolate w-full min-h-[86svh] lg:h-[min(92svh,820px)] flex flex-col justify-between overflow-hidden text-[#011E25]"
    >
      {/* Desktop Right-Aligned Subject Portrait Blending Seamlessly Into the Sage-Mint Gradient */}
      {!imageFailed && (
        <img
          src={HERO_SUBJECT_IMAGE}
          alt="Designer working on a laptop in a minimalist studio"
          referrerPolicy="no-referrer"
          loading="eager"
          fetchPriority="high"
          onError={() => setImageFailed(true)}
          className="hero-subject-blend hidden lg:block pointer-events-none select-none absolute right-0 bottom-0 h-[90%] xl:h-[93%] w-auto max-w-[62%] object-contain object-right-bottom -z-10"
        />
      )}

      {/* Main Hero Foreground Content */}
      <div className="relative z-10 w-full flex-1 flex items-center pt-28 pb-8 lg:pt-24 lg:pb-12">
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[600px]">
            {/* Clean Horizontal Accent Rule + Service Descriptor */}
            <div className="flex items-center gap-3.5 mb-5 sm:mb-6">
              <span className="h-[2px] w-8 bg-[#02998D] shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-[13.5px] font-semibold text-[#011E25] leading-snug">
                Web Development • SEO • Google &amp; Meta Ads • Digital Support
              </span>
            </div>

            {/* Two-Part Display Headline */}
            <h1
              id="hero-heading"
              className="font-[Sora] text-[clamp(2.15rem,4.1vw,3.6rem)] font-semibold leading-[1.09] text-[#011E25]"
            >
              <span className="block">Websites That Build Trust.</span>
              <span className="block text-[#02998D] mt-1">
                Digital Marketing That Brings Customers.
              </span>
            </h1>

            {/* Concise Value Proposition */}
            <p className="mt-6 text-[15.5px] sm:text-[17.5px] leading-[1.68] text-[#354E52] max-w-[540px]">
              Brightpeak designs, develops, and markets fast, mobile-first websites for growing
              businesses—handling everything from domain setup and UI/UX design to Google Search
              rankings and high-converting ad campaigns under one roof.
            </p>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Subject Portrait Stacked Cleanly Below Copy */}
      {!imageFailed && (
        <div className="lg:hidden relative w-full mt-2 overflow-hidden">
          <img
            src={HERO_SUBJECT_IMAGE}
            alt="Designer working on a laptop in a minimalist studio"
            referrerPolicy="no-referrer"
            loading="eager"
            fetchPriority="high"
            onError={() => setImageFailed(true)}
            className="hero-subject-blend block w-full h-auto max-h-[420px] object-cover object-top"
          />
        </div>
      )}
    </section>
  );
}

export default ImageHeroSection;
