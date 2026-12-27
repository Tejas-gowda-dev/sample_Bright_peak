import { ArrowRight } from 'lucide-react';
import { BRAND, type NavTarget } from '../../data/siteData';
import { ScrollRevealText } from '../ScrollRevealText';
import { GlassButton } from '../ui/GlassButton';

interface AboutSectionProps {
  onNavigate: (to: NavTarget) => void;
  reducedMotion: boolean;
}

const ABOUT_HIGHLIGHTS = [
  '14+ Industries Served',
  'End-to-End Execution',
  'Full Client Ownership',
  'Direct WhatsApp Support',
];

export function AboutSection({ onNavigate, reducedMotion }: AboutSectionProps) {
  return (
    <section
      id="about-brightpeak"
      aria-labelledby="about-heading"
      className="scroll-mt-28 bg-[#F4F8FB] text-[#F4F8FB] py-8 sm:py-12 px-3 sm:px-5 lg:px-6"
    >
      <div className="bg-[#081A33] rounded-[28px] sm:rounded-[36px] lg:rounded-[44px] py-14 sm:py-20 lg:py-24 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* About Brightpeak 3D Visual */}
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-[24px] overflow-hidden bg-[#0E2547] shadow-[0_18px_48px_rgba(0,0,0,0.28)]">
                <img
                  src={BRAND.studioImage}
                  alt="Brightpeak Web Development and Digital Growth Studio"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center scale-[1.08]"
                />
              </div>
            </div>

            {/* Compact About Copy, Highlights & CTA */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <p className="text-sm font-semibold text-[#00B8A9]">
                About Brightpeak
              </p>

              <ScrollRevealText
                id="about-heading"
                as="h2"
                mode="reveal"
                reducedMotion={reducedMotion}
                text="One Partner for Your Entire Digital Presence."
                className="mt-3 font-[Sora] text-[1.9rem] sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.12] text-white"
              />

              <p className="mt-5 text-[16px] sm:text-[17px] md:text-[18px] leading-[1.6] text-[#CBD5E1] max-w-[62ch]">
                Most businesses juggle separate vendors for their website, hosting, SEO, and ads—and
                when things break or leads slow down, nobody takes responsibility. Brightpeak brings
                everything under one roof: modern web development, SEO, Google &amp; Meta Ads, and
                ongoing digital support. You get full ownership of your assets, clear communication,
                and a website focused on turning visitors into real inquiries.
              </p>

              <div className="mt-7 w-full grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-4 gap-3">
                {ABOUT_HIGHLIGHTS.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl bg-[#0E2547] border border-[#1E3556] px-3.5 py-3 text-xs sm:text-[13px] font-semibold text-[#F4F8FB] leading-snug"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <GlassButton tone="teal" onClick={() => onNavigate('/about')}>
                  <span>Learn More About Us</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover/glass:translate-x-0.5"
                    aria-hidden="true"
                  />
                </GlassButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
