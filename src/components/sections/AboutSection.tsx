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
      className="scroll-mt-28 bg-[#FFFFFF] text-[#011E25] py-8 sm:py-12 px-3 sm:px-5 lg:px-6"
    >
      <div className="footer-sage-gradient rounded-[28px] sm:rounded-[36px] lg:rounded-[44px] py-14 sm:py-20 lg:py-24 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* About Brightpeak 3D Visual */}
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-[24px] overflow-hidden bg-[#F2F7F6] shadow-[0_18px_48px_rgba(1,30,37,0.08)]">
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
              <p className="font-[Sora] text-sm font-semibold text-[#02998D]">
                About Brightpeak
              </p>

              <ScrollRevealText
                id="about-heading"
                as="h2"
                mode="reveal"
                reducedMotion={reducedMotion}
                text="One Partner for Your Entire Digital Presence."
                className="mt-3 font-[Sora] text-[1.9rem] sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] text-[#011E25]"
              />

              <p className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.7] text-[#354E52] max-w-[62ch]">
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
                    className="rounded-xl bg-[#FFFFFF] px-3.5 py-3 text-xs sm:text-[13px] font-semibold text-[#011E25] leading-snug"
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
