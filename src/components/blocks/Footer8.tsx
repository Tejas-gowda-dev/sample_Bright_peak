import { useRef } from 'react';
import studioArchitectureImg from '../../assets/images/studio_architecture_1796412667790.jpg';
import { BRAND, INDUSTRIES, type NavTarget } from '../../data/siteData';
import type { NavigateOptions } from '../../hooks/useRouter';
import {
  LiquidGlassWordmarkFooter,
  type GlassFooterLinkGroup,
} from '../ui/liquid-glass-wordmark-footer';

export interface Footer8Props {
  onNavigate: (to: NavTarget, options?: NavigateOptions) => void;
  onScrollTop: () => void;
  onOpenCookieSettings: () => void;
  reducedMotion: boolean;
}

const FOOTER_SERVICES: { label: string; serviceTitle: string }[] = [
  { label: 'Web Design & Development', serviceTitle: 'Web Design & Web Development' },
  { label: 'Search Engine Optimization', serviceTitle: 'Search Engine Optimization' },
  { label: 'Social Media Marketing', serviceTitle: 'Social Media Marketing' },
  { label: 'Lead Generation', serviceTitle: 'Lead Generation' },
  { label: 'Ads Management', serviceTitle: 'Ads Management' },
];

const FOOTER_COMPANY_LINKS: { label: string; to: NavTarget }[] = [
  { label: 'Home', to: '/' },
  { label: 'About BrightPeak', to: '/about' },
  { label: 'Capability Previews', to: '/work' },
  { label: 'Resources', to: '/insights' },
  { label: 'Quick Quote', to: '#quick-inquiry' },
];

function BrightPeakMark() {
  return (
    <svg
      width="28"
      height="24"
      viewBox="0 0 36 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M2 27L15.2 4.5L24.2 19.6L28.6 12.2L34.5 27H2Z" fill="#02998D" />
      <path
        d="M15.2 4.5L24.2 19.6L19.4 27H11.6L15.2 4.5Z"
        fill="#011E25"
        fillOpacity="0.24"
      />
      <path d="M15.2 4.5L20.1 13L15.2 10.6L10.3 13L15.2 4.5Z" fill="#011E25" />
    </svg>
  );
}

export function Footer8({
  onNavigate,
  onScrollTop,
  onOpenCookieSettings,
  reducedMotion,
}: Footer8Props) {
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const year = new Date().getFullYear();

  const groups: GlassFooterLinkGroup[] = [
    {
      title: 'Services',
      links: FOOTER_SERVICES.map((svc) => ({
        label: svc.label,
        href: '/services',
        onClick: () => onNavigate('/services', { service: svc.serviceTitle }),
      })),
    },
    {
      title: 'Industries',
      links: INDUSTRIES.map((ind) => ({
        label: ind.name,
        href: `/#industries`,
        onClick: () => onNavigate('/', { industry: ind.id, hash: 'industries' }),
      })),
    },
    {
      title: 'Company',
      links: [
        ...FOOTER_COMPANY_LINKS.map((item) => ({
          label: item.label,
          href: item.to,
          onClick: () => onNavigate(item.to),
        })),
        {
          label: BRAND.email,
          href: `mailto:${BRAND.email}`,
        },
      ],
    },
  ];

  const handleSubscribe = async (email: string) => {
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      throw new Error('Invalid email');
    }
    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Footer Subscriber',
        email: trimmed,
        company: '',
        service: 'Web Design & Web Development',
        timeline: 'Exploratory / Flexible',
        message: 'Requested BrightPeak website & marketing tips from the footer form.',
      }),
    }).catch(() => undefined);
  };

  return (
    <div className="relative bg-white overflow-x-clip border-t border-[#DCE8E4]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
        {/* Framed Soft Studio Refraction Stage on Pure White Outer Ground */}
        <div className="relative isolate rounded-[32px] overflow-hidden border border-[#DCE8E4] px-3 py-6 sm:px-10 sm:py-12 shadow-[0_20px_54px_rgba(1,30,37,0.06)]">
          {/* Same-Origin Studio Backdrop for Authentic Liquid Glass & 3D Wordmark Refraction */}
          <div
            ref={sceneRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20 bg-cover bg-center scale-105"
            style={{ backgroundImage: `url("${studioArchitectureImg}")` }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white/76 via-[#F2F8F6]/68 to-white/82"
          />

          <LiquidGlassWordmarkFooter
            wordmark={BRAND.name}
            brand={BRAND.name}
            brandHref="/"
            onBrandClick={() => onNavigate('/')}
            brandIcon={<BrightPeakMark />}
            title={BRAND.tagline}
            description="We help businesses identify the problems holding them back and build the strategies, systems and solutions they need to grow."
            theme="light"
            accent="#02998D"
            glass={{
              blur: 18,
              opacity: 0.44,
              saturation: 1.35,
              edge: 0.88,
              distortion: 26,
              tint: '#F2F8F6',
            }}
            depth={0.28}
            motion={!reducedMotion}
            motionIntensity={reducedMotion ? 0 : 0.9}
            rippleStrength={reducedMotion ? 0 : 0.85}
            cursorSize={32}
            showCursor={!reducedMotion}
            refractionImage={studioArchitectureImg}
            refractionTargetRef={sceneRef}
            refractionOverlay="rgba(242, 248, 246, 0.56)"
            groups={groups}
            copyright={`© ${year} ${BRAND.name} · Strategy · Technology · Growth`}
            subscriptionNote="Practical tips on websites, Google SEO, social media, and lead generation."
            onSubscribe={handleSubscribe}
            bottomLinks={
              <>
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/privacy');
                  }}
                  className="hover:text-[#02998D] underline underline-offset-4 decoration-[#011E25]/40 hover:decoration-[#02998D] transition-colors"
                >
                  Privacy Policy
                </a>
                <button
                  type="button"
                  onClick={onOpenCookieSettings}
                  className="hover:text-[#02998D] underline underline-offset-4 decoration-[#011E25]/40 hover:decoration-[#02998D] transition-colors"
                >
                  Cookie settings
                </button>
                <button
                  type="button"
                  onClick={onScrollTop}
                  className="hover:text-[#02998D] underline underline-offset-4 decoration-[#011E25]/40 hover:decoration-[#02998D] transition-colors"
                >
                  Back to top
                </button>
              </>
            }
          />
        </div>
      </div>
    </div>
  );
}
