import { ArrowUpRight, Mail } from 'lucide-react';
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
  return (
    <section
      id="quick-inquiry"
      aria-labelledby="quick-inquiry-heading"
      className="scroll-mt-24 relative z-20 sage-mint-gradient text-[#011E25] py-20 sm:py-28"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="rounded-[28px] bg-white border border-[#8BC5B9]/45 p-6 sm:p-10 lg:p-14 shadow-[0_18px_48px_-24px_rgba(1,30,37,0.12)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Editorial Value Column */}
            <div className="lg:col-span-5">
              <ScrollRevealText
                id="quick-inquiry-heading"
                as="h2"
                mode="reveal"
                reducedMotion={reducedMotion}
                text="Contact Us"
                className="font-[Sora] text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#011E25] text-balance"
              />
              <p className="mt-4 text-[15px] leading-relaxed text-[#28454B]">
                Skip the long form and start a real conversation in 20 seconds. Pick what you need,
                choose your timeline, and share your WhatsApp number so our team can reply right
                away.
              </p>

              <div className="mt-8 space-y-4 text-sm text-[#28454B]">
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
                  className="group inline-flex max-w-full flex-wrap items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F2F8F6] hover:bg-[#E5F2EE] border border-[#DCE8E4] text-xs font-medium text-[#011E25] hover:text-[#02998D] transition-colors break-all sm:break-normal"
                >
                  <Mail className="w-3.5 h-3.5 text-[#02998D] shrink-0" aria-hidden="true" />
                  <span>Prefer email? {BRAND.email}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Interactive Quiz Column */}
            <div className="lg:col-span-7">
              <QuickWhatsAppQuiz
                variant="inline"
                surface="default"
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
