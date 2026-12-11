import { useId, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_PEAK } from '../../animations/gsapSetup';
import { BRAND, type RoutePath } from '../../data/siteData';
import { ScrollRevealText } from '../ScrollRevealText';
import { QuickWhatsAppQuiz } from '../QuickWhatsAppQuiz';

interface ContactCtaSectionProps {
  initialService?: string;
  preselectNonce?: number;
  currentRoute?: RoutePath;
  reducedMotion: boolean;
}

export function ContactCtaSection({
  initialService,
  preselectNonce = 0,
  currentRoute,
  reducedMotion,
}: ContactCtaSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const glassCardRef = useRef<HTMLDivElement | null>(null);
  const filterId = `lg-cta-${useId().replace(/:/g, '')}`;
  const [sheen, setSheen] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 25,
    active: false,
  });

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;
      gsap.from('.cta-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 86%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !glassCardRef.current) return;
    const rect = glassCardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSheen({ x, y, active: true });
  };

  const handlePointerLeave = () => {
    setSheen((prev) => ({ ...prev, active: false }));
  };

  return (
    <section
      id="quick-inquiry"
      ref={sectionRef}
      aria-labelledby="quick-inquiry-heading"
      className="scroll-mt-24 relative z-20 overflow-hidden bg-[#DCECE8] text-[#011E25] py-20 sm:py-28"
    >
      {/* Hidden SVG Liquid-Glass Specular Refraction Filter */}
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          <filter
            id={filterId}
            x="0"
            y="0"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.008 0.015"
              numOctaves="2"
              seed="11"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="2.5" result="soft" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="soft"
              scale="28"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Luminous Ambient Refraction Orbs Behind the Glass Vessel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-24 -left-20 w-[420px] h-[420px] rounded-full bg-[#38D3C4]/35 blur-[90px]"
        />
        <div
          className="absolute top-1/3 right-[-6%] w-[460px] h-[460px] rounded-full bg-[#02998D]/28 blur-[100px]"
        />
        <div
          className="absolute -bottom-28 left-1/3 w-[380px] h-[380px] rounded-full bg-[#FFFFFF]/75 blur-[85px]"
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Main Unified Liquid-Glass Vessel */}
        <div
          ref={glassCardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative overflow-hidden rounded-[32px] bg-white/32 backdrop-blur-2xl backdrop-saturate-[185%] border border-white/80 p-6 sm:p-10 lg:p-14 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),inset_0_-2px_10px_rgba(2,153,141,0.12),0_28px_70px_-24px_rgba(1,30,37,0.24)]"
        >
          {/* Specular Top Liquid Glass Edge Highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-[1.5px] bg-white/95"
          />

          {/* Interactive Pointer-Tracking Caustic Specular Glint */}
          {!reducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: sheen.active ? 1 : 0.35,
                background: `radial-gradient(520px circle at ${sheen.x}% ${sheen.y}%, rgba(255,255,255,0.42), rgba(56,211,196,0.10) 40%, transparent 72%)`,
              }}
            />
          )}

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Editorial Value Column */}
            <div className="lg:col-span-5">
              <ScrollRevealText
                id="quick-inquiry-heading"
                as="h2"
                mode="reveal"
                reducedMotion={reducedMotion}
                text="Skip the long form and start a real conversation in 20 seconds"
                className="font-[Sora] text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#011E25] text-balance"
              />
              <p className="cta-reveal mt-4 text-[15px] leading-relaxed text-[#28454B]">
                Pick what you need, tap your timeline, and share your WhatsApp number last. Your
                answers land straight on our WhatsApp so we can reply while you are still here.
              </p>

              <div className="cta-reveal mt-8 space-y-4 text-sm text-[#28454B]">
                <p className="flex flex-wrap items-center gap-2 text-[#011E25] font-medium">
                  <span>One question at a time</span>
                  <span aria-hidden="true" className="text-[#02998D]">
                    ·
                  </span>
                  <span>No spam</span>
                  <span aria-hidden="true" className="text-[#02998D]">
                    ·
                  </span>
                  <span>Fast human reply</span>
                </p>

                <a
                  href={`mailto:${BRAND.email}`}
                  className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/40 hover:bg-white/68 backdrop-blur-xl border border-white/75 text-xs font-medium text-[#011E25] hover:text-[#02998D] transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.92)]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#02998D]" aria-hidden="true" />
                  <span>Prefer email? {BRAND.email}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Liquid-Glass Interactive Quiz Chamber */}
            <div className="cta-reveal lg:col-span-7">
              <QuickWhatsAppQuiz
                variant="inline"
                surface="glass"
                preselectedService={initialService}
                preselectNonce={preselectNonce}
                currentRoute={currentRoute}
                reducedMotion={reducedMotion}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
