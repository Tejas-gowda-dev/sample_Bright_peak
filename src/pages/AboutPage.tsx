import { ArrowRight, Compass, LifeBuoy, ShieldCheck, Zap } from 'lucide-react';
import { BRAND, type NavTarget } from '../data/siteData';
import type { NavigateOptions } from '../hooks/useRouter';
import { EditorialImage } from '../components/EditorialImage';
import { WhatsAppGlyph } from '../components/QuickWhatsAppQuiz';
import { ScrollRevealText } from '../components/ScrollRevealText';
import { CardDeal, type DealCard } from '../components/ui/card-deal';
import { GlassButton } from '../components/ui/GlassButton';

interface AboutPageProps {
  onNavigate: (to: NavTarget, options?: NavigateOptions) => void;
  reducedMotion: boolean;
}

const CORE_VALUES = [
  {
    icon: Compass,
    title: 'Business-First Thinking',
    description:
      'We don’t add unnecessary features or confusing jargon. Every page, button, and ad campaign is planned around helping your customers understand your value and contact you easily.',
  },
  {
    icon: ShieldCheck,
    title: 'Full Client Ownership',
    description:
      'Your domain name, website files, and ad accounts stay completely in your name. Even when we manage renewals, hosting, and updates for your convenience, ownership always belongs to you.',
  },
  {
    icon: Zap,
    title: 'Built for Speed & Mobile',
    description:
      'Most visitors discover businesses on their phones. We design and engineer mobile-first websites that load quickly, look sharp on every screen, and make inquiring effortless.',
  },
  {
    icon: LifeBuoy,
    title: 'Long-Term Digital Support',
    description:
      'Launch day isn’t the finish line. We stay beside you with timely domain renewals, secure hosting, routine updates, and performance-focused marketing so your online presence keeps growing with your business.',
  },
];

const CORE_VALUE_CARDS: DealCard[] = CORE_VALUES.map((value) => {
  const IconComp = value.icon;
  return {
    label: `${value.title}: ${value.description}`,
    content: (
      <div className="h-full w-full bg-[var(--deal-bg,#FFFFFF)] text-[var(--deal-ink,#011E25)] [container-type:size]">
        <div className="flex h-full flex-col justify-between gap-[3cqw] p-[7cqw]">
          <div className="flex flex-col items-start gap-[3.5cqw]">
            <span className="inline-flex h-[10.5cqw] w-[10.5cqw] min-h-10 min-w-10 max-h-12 max-w-12 items-center justify-center rounded-2xl bg-[var(--deal-icon-bg,#F2F8F6)] text-[var(--deal-accent,#02998D)] shrink-0">
              <IconComp className="h-[52%] w-[52%]" strokeWidth={1.9} aria-hidden="true" />
            </span>
            <h3 className="font-[Sora] text-[clamp(1.15rem,5.2cqw,1.55rem)] font-semibold leading-[1.18] text-[var(--deal-ink,#011E25)]">
              {value.title}
            </h3>
          </div>

          <p className="text-[clamp(0.84rem,3.1cqw,0.98rem)] leading-[1.6] text-[var(--deal-mute,#526865)]">
            {value.description}
          </p>
        </div>
      </div>
    ),
  };
});

const TRUST_HIGHLIGHTS = [
  '14+ Industries Served',
  'End-to-End Design, Dev, SEO & Ads',
  '100% Client Ownership',
  'Direct WhatsApp & Phone Support',
];

export function AboutPage({ onNavigate, reducedMotion }: AboutPageProps) {
  const envWhatsApp =
    typeof import.meta !== 'undefined' ? import.meta.env?.VITE_WHATSAPP_NUMBER : undefined;
  const rawWhatsApp =
    typeof envWhatsApp === 'string' && envWhatsApp.trim()
      ? envWhatsApp.trim()
      : BRAND.whatsappNumber;
  const whatsappDigits = rawWhatsApp.replace(/\D+/g, '') || BRAND.whatsappNumber;
  const whatsappHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    'Hi Brightpeak, I would like to have a quick chat about improving our online presence.'
  )}`;

  return (
    <div className="pt-[96px] bg-[#FFFFFF] text-[#011E25]">
      {/* Intro & Main Story */}
      <section aria-labelledby="about-page-heading" className="py-14 sm:py-24 bg-[#FFFFFF]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 flex flex-col items-start">
              <p className="font-[Sora] text-sm font-semibold text-[#02998D]">
                About Brightpeak
              </p>

              <ScrollRevealText
                id="about-page-heading"
                as="h1"
                mode="reveal"
                reducedMotion={reducedMotion}
                text="One Partner for Your Entire Digital Presence."
                className="mt-3 font-[Sora] text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold leading-[1.09] text-[#011E25]"
              />

              <p className="mt-4 font-[Sora] text-lg sm:text-[21px] font-medium leading-[1.45] text-[#02998D] max-w-[38ch]">
                Websites that build instant trust. Digital marketing that brings real customers.
              </p>

              <div className="mt-7 space-y-5 text-[15.5px] sm:text-[17px] leading-[1.72] text-[#526865] max-w-[62ch]">
                <p>
                  Most businesses end up juggling three or four different vendors—one for the
                  website, another for hosting, someone else for SEO, and a separate freelancer for
                  Google or Instagram ads. When things break or leads slow down, nobody takes
                  responsibility.
                </p>
                <p>
                  We built Brightpeak to fix that. We bring modern website design &amp; development,
                  search engine optimization (SEO), Google &amp; Meta Ads, and reliable domain,
                  hosting &amp; digital support together under one roof. Whether you are launching
                  your first business website or upgrading an established brand, we focus on what
                  actually matters: fast mobile performance, clear messaging that earns trust, and
                  simple ways for customers to reach you on WhatsApp, phone, or email.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[28px] overflow-hidden bg-[#F2F8F6]">
                <EditorialImage
                  src={BRAND.studioImage}
                  alt="Brightpeak web development and digital marketing team"
                  aspectClass="aspect-[4/3]"
                  fallbackTitle="Brightpeak Digital Studio"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values — Scroll-Dealt 3D Card Grid (Matching Footer Sage-Mint Rounded Style) */}
      <div className="bg-[#FFFFFF] px-3 sm:px-5 lg:px-6">
        <CardDeal
          cards={CORE_VALUE_CARDS}
          columns={2}
          aspect={0.68}
          radius={24}
          length={3.2}
          tint="#02998D"
          tintInk="#FFFFFF"
          shade="#011E25"
          curl={100}
          headroom={0.14}
          footroom={0.12}
          reducedMotion={reducedMotion}
          ariaLabelledBy="core-values-heading"
          className="bg-[#FFFFFF]"
          panelClassName="footer-sage-gradient rounded-[28px] sm:rounded-[36px] lg:rounded-[44px] top-3 h-[calc(100svh-1.5rem)] sm:top-5 sm:h-[calc(100svh-2.5rem)] lg:top-6 lg:h-[calc(100svh-3rem)]"
        >
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 pb-[4svh] text-center">
            <div
              className="max-w-3xl"
              style={{
                opacity: reducedMotion ? 0 : 'clamp(0, 1 - (var(--p) - 0.01) * 11, 1)',
                translate: reducedMotion
                  ? '0 0'
                  : '0 calc(clamp(0, var(--p) - 0.01, 0.1) * -56svh)',
                filter: reducedMotion
                  ? 'none'
                  : 'blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 48px))',
              }}
            >
              <h2
                id="core-values-heading"
                className="font-[Sora] text-[clamp(2.2rem,5.2vw,4rem)] font-semibold leading-[1.08] text-[#011E25]"
              >
                <span className="block">Our Core Values</span>
                <span className="block mt-2 text-[#02998D]">Built to Last</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#354E52]">
                Scroll to explore the four principles behind every project we ship
              </p>
            </div>
          </div>
        </CardDeal>
      </div>

      {/* Quick Trust Strip */}
      <section aria-label="Brightpeak highlights" className="py-14 sm:py-20 bg-[#FFFFFF]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="rounded-[28px] bg-[#F2F8F6] px-6 py-8 sm:px-10 sm:py-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {TRUST_HIGHLIGHTS.map((highlight) => (
                <div
                  key={highlight}
                  className="font-[Sora] text-base sm:text-[17px] font-semibold text-[#011E25] leading-snug"
                >
                  {highlight}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing Call-to-Action */}
      <section aria-labelledby="about-cta-heading" className="pb-20 sm:pb-28 bg-[#FFFFFF]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="rounded-[28px] bg-[#011E25] text-[#FFFFFF] px-7 py-12 sm:px-14 sm:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <h2
                id="about-cta-heading"
                className="font-[Sora] text-2xl sm:text-4xl font-semibold leading-[1.16] text-[#FFFFFF]"
              >
                Want to know how we can improve your online presence?
              </h2>
              <p className="mt-4 text-[15.5px] sm:text-[17px] leading-[1.68] text-[#CDE2DC]">
                Let&apos;s have a quick 15-minute chat about your business and map out a practical
                plan—no pressure, no technical jargon.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <GlassButton
                tone="teal"
                size="lg"
                onClick={() => onNavigate('/book-a-call')}
              >
                <span>Book a Free Consultation</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </GlassButton>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-xl bg-[#0D333C] hover:bg-[#144450] text-[#FFFFFF] text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#02998D]"
              >
                <WhatsAppGlyph className="w-4 h-4 text-[#8BC5B9]" />
                <span>Talk to Us on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
