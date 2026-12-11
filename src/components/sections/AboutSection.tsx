import { useRef } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Gauge,
  Layers,
  Lock,
  ShieldCheck,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_PEAK } from '../../animations/gsapSetup';
import { BRAND, type NavTarget } from '../../data/siteData';
import { EditorialImage } from '../EditorialImage';
import { AnimatedIcon3D } from '../AnimatedIcon3D';
import { ScrollRevealText } from '../ScrollRevealText';
import { GlassButton } from '../ui/GlassButton';

interface AboutSectionProps {
  onNavigate: (to: NavTarget) => void;
  reducedMotion: boolean;
}

const CREDIBILITY_MATRIX = [
  {
    index: '01.',
    metric: '100% Yours',
    title: 'Complete Client Ownership',
    detail:
      'Your domain name, website source code, and Google/Meta ad accounts are registered in your business name from day one—never locked in.',
    icon: ShieldCheck,
    delay: 0,
  },
  {
    index: '02.',
    metric: '95–99+ Score',
    title: 'Mobile-First Speed Engineering',
    detail:
      'Engineered for smartphones first with sub-second page loads, clean Schema.org markup, and thumb-friendly WhatsApp & call actions.',
    icon: Gauge,
    delay: 0.6,
  },
  {
    index: '03.',
    metric: '4-in-1 System',
    title: 'Full-Stack Web + Growth Expertise',
    detail:
      'Website design, Google SEO, paid Google/Meta ads, and managed hosting/support working as one accountable engine under one roof.',
    icon: Layers,
    delay: 1.2,
  },
  {
    index: '04.',
    metric: '0% Markup',
    title: 'Transparent Ad Spend & Direct Leads',
    detail:
      'You pay Google and Meta directly from your own ad accounts while every click is tracked to real phone calls and WhatsApp inquiries.',
    icon: TrendingUp,
    delay: 1.8,
  },
];

export function AboutSection({ onNavigate, reducedMotion }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.about-cred-card', {
        y: 36,
        rotateX: 8,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.about-cred-grid',
          start: 'top 82%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="about-brightpeak"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="scroll-mt-28 bg-white text-[#011E25] py-24 sm:py-32 border-b border-[#DCE8E4]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Centered Agency Story Header: "One Partner for Your Entire Digital Presence" */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto pb-12 border-b border-[#DCE8E4]">
          <p className="text-xs sm:text-sm font-semibold text-[#02998D] mb-3">
            06. About &amp; Trust · Why Businesses Choose BrightPeak
          </p>
          <ScrollRevealText
            id="about-heading"
            as="h2"
            mode="reveal"
            reducedMotion={reducedMotion}
            text="One Partner for Your Entire Digital Presence."
            className="font-[Sora] text-2xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.028em] leading-[1.15] text-[#011E25]"
          />
          <p className="mt-4 text-sm sm:text-base leading-[1.7] text-[#526865] max-w-2xl">
            Most businesses waste time and budget coordinating between a web developer who does not
            understand marketing, an SEO freelancer who cannot fix site speed, and an ad agency
            sending paid traffic to slow pages. BrightPeak brings everything under one accountable
            roof—so your website, search rankings, paid ads, and ongoing support pull in the same
            direction.
          </p>
        </div>

        {/* Visual Credibility Block (Highlighting Full-Stack & Growth Expertise) + Studio Showcase */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Visual Credibility Block & Studio Architecture */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="relative flex-1 rounded-[24px] overflow-hidden border border-[#DCE8E4] bg-[#F2F8F6] min-h-[260px]">
              <EditorialImage
                src={BRAND.studioImage}
                alt="BrightPeak Web Development and Digital Growth Studio"
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                fallbackTitle="BrightPeak Digital Growth Studio"
              />
              {/* Measured Scrim Overlay with Full-Stack + Growth Credibility Readout */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#011E25]/95 via-[#011E25]/70 to-transparent p-6 text-white">
                <p className="font-mono text-[11px] font-semibold text-[#38D3C4]">
                  FULL-STACK &amp; GROWTH CREDIBILITY
                </p>
                <p className="mt-1 font-[Sora] text-lg font-semibold leading-snug">
                  Design + Engineering + SEO + Paid Ads + Managed Support
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#DCE8E4]">
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-[#38D3C4]" />
                    <span>100% Ownership</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-[#38D3C4]" />
                    <span>1–2 Week Launch</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F2F8F6] border border-[#DCE8E4] p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-[Sora] text-sm font-semibold text-[#011E25]">
                  Want to see how we audit your current site?
                </p>
                <p className="text-xs text-[#526865] mt-0.5">
                  Free speed, SEO, and conversion check—no obligation.
                </p>
              </div>
              <GlassButton
                tone="teal"
                size="sm"
                onClick={() => onNavigate('#quick-inquiry')}
              >
                <span>Request Audit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </GlassButton>
            </div>
          </div>

          {/* Right Column: 4-Card Visual Credibility Matrix */}
          <div className="about-cred-grid scroll-3d-wrap lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {CREDIBILITY_MATRIX.map((item) => (
              <article
                key={item.title}
                className="about-cred-card group rounded-2xl bg-white border border-[#DCE8E4] hover:border-[#02998D] p-6 flex flex-col justify-between transition-colors duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <AnimatedIcon3D
                      icon={item.icon}
                      theme="teal"
                      size="sm"
                      floatDelay={item.delay}
                      reducedMotion={reducedMotion}
                    />
                    <span className="font-mono text-xs font-semibold text-[#02998D] bg-[#F2F8F6] border border-[#DCE8E4] px-2.5 py-1 rounded-lg tabular-nums">
                      {item.metric}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xs font-semibold text-[#02998D] tabular-nums">
                      {item.index}
                    </span>
                    <h3 className="font-[Sora] text-lg font-semibold text-[#011E25]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#526865]">{item.detail}</p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#DCE8E4] flex items-center gap-2 text-xs font-medium text-[#011E25]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#02998D] shrink-0" />
                  <span>Included in every BrightPeak engagement</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
