import { useRef } from 'react';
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

  return (
    <section
      id="quick-inquiry"
      ref={sectionRef}
      aria-labelledby="quick-inquiry-heading"
      className="scroll-mt-24 relative z-20 bg-white text-[#011E25] py-20 sm:py-28 border-t border-b border-[#DCE8E4]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Value Column */}
          <div className="lg:col-span-5">
            <p className="cta-reveal text-xs font-medium text-[#02998D] mb-3">
              Quick WhatsApp Inquiry · 3 Simple Taps
            </p>
            <ScrollRevealText
              id="quick-inquiry-heading"
              as="h2"
              mode="reveal"
              reducedMotion={reducedMotion}
              text="Skip the long form. Start a real conversation in 20 seconds."
              className="font-[Sora] text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#011E25] text-balance"
            />
            <p className="cta-reveal mt-4 text-[15px] leading-relaxed text-[#607471]">
              Pick what you need, tap your timeline, and share your WhatsApp number last. Your
              answers land straight on our WhatsApp so we can reply while you are still here.
            </p>

            <div className="cta-reveal mt-8 pt-6 border-t border-[#DCE8E4] space-y-3 text-sm text-[#607471]">
              <p className="flex items-center gap-2 text-[#011E25] font-medium">
                <span>One question at a time</span>
                <span aria-hidden="true" className="text-[#B8CFC9]">
                  ·
                </span>
                <span>No spam</span>
                <span aria-hidden="true" className="text-[#B8CFC9]">
                  ·
                </span>
                <span>Fast human reply</span>
              </p>

              <a
                href={`mailto:${BRAND.email}`}
                className="group inline-flex items-center gap-2 text-xs text-[#607471] hover:text-[#02998D] transition-colors pt-1"
              >
                <Mail className="w-3.5 h-3.5 text-[#02998D]" aria-hidden="true" />
                <span>Prefer email? {BRAND.email}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Single-Elevation 3-Step Quiz Card */}
          <div className="cta-reveal lg:col-span-7 rounded-2xl bg-white border border-[#DCE8E4] p-6 sm:p-9 shadow-[0_12px_36px_rgba(1,30,37,0.04)]">
            <QuickWhatsAppQuiz
              variant="inline"
              preselectedService={initialService}
              preselectNonce={preselectNonce}
              currentRoute={currentRoute}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
