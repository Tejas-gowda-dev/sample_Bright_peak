import { useRef } from 'react';
import { ArrowRight, Compass, Layers, SlidersHorizontal } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_PEAK } from '../../animations/gsapSetup';
import { BRAND, type RoutePath } from '../../data/siteData';
import { EditorialImage } from '../EditorialImage';
import { AnimatedIcon3D } from '../AnimatedIcon3D';
import { ScrollRevealText } from '../ScrollRevealText';

interface AboutSectionProps {
  onNavigate: (to: RoutePath) => void;
  reducedMotion: boolean;
}

const STUDIO_PILLARS = [
  {
    index: '01.',
    title: 'Problem-First Thinking',
    detail:
      'We diagnose the operational, positioning, or conversion bottlenecks holding your business back before prescribing tools or builds.',
    icon: Compass,
    delay: 0,
  },
  {
    index: '02.',
    title: 'Connected Digital Systems',
    detail:
      'Your website, UI/UX design, branding, SEO/AEO visibility, CRM pipeline, and automation are engineered to work as one asset.',
    icon: Layers,
    delay: 1.0,
  },
  {
    index: '03.',
    title: 'Tailored, Never Cookie-Cutter',
    detail:
      'No rigid fixed packages—every engagement is scoped cleanly around your current stage, industry realities, and growth goals.',
    icon: SlidersHorizontal,
    delay: 2.0,
  },
];

export function AboutSection({ onNavigate, reducedMotion }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.about-pillar-card', {
        y: 42,
        rotateX: 10,
        opacity: 0,
        duration: 0.78,
        stagger: 0.12,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.about-pillars-deck',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.about-image-frame', {
        clipPath: 'inset(12% 0% 12% 0%)',
        scale: 1.04,
        duration: 1.0,
        ease: EASE_PEAK,
        clearProps: 'clipPath,transform',
        scrollTrigger: {
          trigger: '.about-image-frame',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.to('.about-parallax-img', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-image-frame',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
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
      className="bg-white text-[#011E25] py-24 sm:py-32 border-b border-[#DCE8E4]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Top Editorial Scroll-Scrubbed Illuminating Manifesto */}
        <div className="max-w-4xl pb-14 sm:pb-16 border-b border-[#DCE8E4]">
          <p className="text-xs font-medium text-[#02998D] mb-4">01. About BrightPeak</p>
          <ScrollRevealText
            id="about-heading"
            as="h2"
            mode="scrub"
            reducedMotion={reducedMotion}
            text="Businesses don’t stall from a lack of services—disconnected websites, unclear positioning, and broken systems hold them back."
            className="font-[Sora] text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.15] text-[#011E25]"
          />
          <p className="mt-6 text-[15px] sm:text-base leading-[1.7] text-[#607471] max-w-2xl">
            BrightPeak unites website design and development, brand positioning, strategy, RevOps,
            and practical automation under one roof—turning your digital presence into an active
            business and sales engine.
          </p>
        </div>

        {/* Bottom Asymmetric Reversed Split: Architectural Studio Visual + 3D Scroll Pillar Cards */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="about-image-frame reveal-mask relative flex-1 rounded-2xl overflow-hidden border border-[#DCE8E4]">
              <div className="about-parallax-img h-full w-full">
                <EditorialImage
                  src={BRAND.studioImage}
                  alt="BrightPeak minimalist creative technology studio interior with dark teal steel windows and pale concrete walls"
                  aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                  fallbackTitle="BrightPeak Studio Architecture"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#607471]">
                BrightPeak · Design Systems · 3D WebGL · Growth Architecture
              </span>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about');
                }}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#011E25] hover:text-[#02998D] whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Read Our Philosophy</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="about-pillars-deck scroll-3d-wrap lg:col-span-6 flex flex-col justify-between gap-5">
            {STUDIO_PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="about-pillar-card group flex items-start gap-5 rounded-2xl bg-white border border-[#DCE8E4] hover:border-[#02998D] p-6 sm:p-7 transition-colors duration-200"
              >
                <AnimatedIcon3D
                  icon={pillar.icon}
                  theme="light"
                  size="md"
                  floatDelay={pillar.delay}
                  reducedMotion={reducedMotion}
                />
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-[Sora] text-xs font-semibold tabular-nums text-[#02998D]">
                      {pillar.index}
                    </span>
                    <h3 className="font-[Sora] text-lg font-semibold tracking-tight text-[#011E25] group-hover:text-[#02998D] transition-colors">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#607471]">{pillar.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
