import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { NavTarget } from '../../data/siteData';
import type { NavigateOptions } from '../../hooks/useRouter';
import { buildWhatsAppHref } from '../../utils/contact';
import { WhatsAppGlyph } from '../QuickWhatsAppQuiz';
import { GlassButton } from '../ui/GlassButton';

export interface ImageHeroSectionProps {
  onNavigate?: (to: NavTarget, options?: NavigateOptions) => void;
}

const HERO_BACKGROUND_IMAGE = '/assets/aistudio/hero_brightpeak_background.webp';

export function ImageHeroSection({ onNavigate }: ImageHeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="bg-[#FFFFFF] px-2.5 sm:px-5 lg:px-6 pt-2.5 sm:pt-4 lg:pt-5">
      <section
        id="hero"
        aria-labelledby="hero-heading"
        className="relative isolate w-full min-h-[auto] sm:min-h-[78svh] lg:min-h-[min(88svh,760px)] flex flex-col justify-between overflow-hidden rounded-[24px] sm:rounded-[36px] lg:rounded-[44px] bg-[#F7FAFB] text-[#011E25]"
      >
      {/* Tablet / Laptop / Desktop Panoramic Isometric Hero Artwork */}
      {!imageFailed && (
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 overflow-hidden -z-10 pointer-events-none select-none"
        >
          <img
            src={HERO_BACKGROUND_IMAGE}
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-center scale-[1.04] opacity-25 lg:opacity-75 xl:opacity-100 transition-opacity duration-300"
          />
        </div>
      )}

      {/* Centered Editorial Hero Content Framing the Open Canvas */}
      <div className="relative z-10 w-full flex-1 flex items-center pt-24 pb-8 sm:pt-32 sm:pb-12 lg:pt-32 lg:pb-16">
        <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[680px] lg:max-w-[600px] xl:max-w-[700px] text-center flex flex-col items-center">
            {/* Simple Descriptor Line */}
            <p className="text-[11.5px] sm:text-[13.5px] font-semibold text-[#011E25] leading-relaxed mb-4 sm:mb-5 text-balance">
              Web Development • SEO • Google &amp; Meta Ads • Digital Support
            </p>

            {/* Primary Display Headline */}
            <h1
              id="hero-heading"
              className="font-[Sora] text-[clamp(1.85rem,5.2vw,3.65rem)] font-semibold leading-[1.12] text-[#011E25] text-balance"
            >
              <span className="block">Websites That Build Trust.</span>
              <span className="block text-[#02998D] mt-1.5">
                Digital Marketing That Brings Customers.
              </span>
            </h1>

            {/* Supporting Value Proposition */}
            <p className="mt-5 sm:mt-6 text-[14.5px] sm:text-[16.5px] xl:text-[17.5px] leading-[1.68] text-[#354E52] max-w-[540px] xl:max-w-[590px]">
              Brightpeak designs, develops, and markets fast, mobile-first websites for growing
              businesses—handling everything from domain setup and UI/UX design to Google Search
              rankings and high-converting ad campaigns under one roof.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-[340px] sm:max-w-none sm:w-auto">
              <GlassButton
                tone="teal"
                size="lg"
                onClick={() => onNavigate?.('#quick-inquiry')}
                className="w-full sm:w-auto"
              >
                <span>Get a Free Audit</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover/glass:translate-x-0.5 shrink-0"
                  aria-hidden="true"
                />
              </GlassButton>

              <GlassButton
                as="a"
                tone="light"
                size="lg"
                href={buildWhatsAppHref(
                  'Hi Brightpeak, I would like to discuss a website and digital growth plan for my business.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <WhatsAppGlyph className="w-4 h-4 text-[#02998D] shrink-0" />
                <span>Talk on WhatsApp</span>
              </GlassButton>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile View Shows the Full Panoramic Illustration Cleanly Below Copy */}
      {!imageFailed && (
        <div className="md:hidden relative w-full overflow-hidden">
          <img
            src={HERO_BACKGROUND_IMAGE}
            alt="Web design, tablet layout, mobile app, and analytics growth illustration"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="block w-full aspect-[16/9] object-cover object-center scale-[1.04]"
          />
        </div>
      )}
      </section>
    </div>
  );
}

export default ImageHeroSection;
