import { useRef } from 'react';
import studioArchitectureImg from '../../assets/images/studio_architecture_1796412667790.webp';
import { BRAND, INDUSTRIES, SERVICES, type NavTarget } from '../../data/siteData';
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

const FOOTER_COMPANY_LINKS: { label: string; to: NavTarget }[] = [
  { label: 'Home', to: '/' },
  { label: 'Core Services', to: '/services' },
  { label: 'About & Credibility', to: '/about' },
  { label: 'Capability Previews', to: '/work' },
  { label: 'Resources & Playbooks', to: '/insights' },
  { label: 'Book a Call', to: '/book-a-call' },
];

function AscendingPeakPrismMark() {
  return (
    <svg
      width="30"
      height="26"
      viewBox="0 0 38 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M2 28L14.8 4.5L23.6 20.4L18.8 28H2Z" fill="#02998D" />
      <path
        d="M14.8 4.5L23.6 20.4L18.8 28H11.4L14.8 4.5Z"
        fill="#011E25"
        fillOpacity="0.22"
      />
      <path d="M18.8 28L26.8 14.2L35.5 28H18.8Z" fill="#38D3C4" fillOpacity="0.85" />
      <path d="M14.8 4.5L19.4 12.6L14.8 10.2L10.2 12.6L14.8 4.5Z" fill="#011E25" />
      <path
        d="M17.5 21.5L32.5 8.5M32.5 8.5H24.8M32.5 8.5V16.2"
        stroke="#011E25"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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
      title: 'Core Services',
      links: SERVICES.map((svc) => ({
        label: svc.title,
        href: '/services',
        onClick: () => onNavigate('/services', { service: svc.title }),
      })),
    },
    {
      title: 'Industries (8 Verticals)',
      links: INDUSTRIES.map((ind) => ({
        label: ind.name,
        href: `/industries`,
        onClick: () => onNavigate('/industries', { industry: ind.id }),
      })),
    },
    {
      title: 'Quick Links',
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
        service: 'Website Design & Development',
        timeline: 'Growth Playbooks',
        message: 'Subscribed to monthly website speed, Google SEO, and ad conversion playbooks.',
      }),
    }).catch(() => undefined);
  };

  return (
    <div className="relative bg-white overflow-x-clip border-t border-[#DCE8E4] pb-16 sm:pb-8">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
        {/* Framed Soft Studio Refraction Stage with Ascending Peak Prism Mark, Quick Links & 8 Industry Links */}
        <div className="relative isolate rounded-[32px] overflow-hidden border border-[#DCE8E4] px-3 py-6 sm:px-10 sm:py-12 shadow-[0_20px_54px_rgba(1,30,37,0.06)]">
          <div
            ref={sceneRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20 bg-cover bg-center scale-105"
            style={{ backgroundImage: `url("${studioArchitectureImg}")` }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-white/75"
          />

          <LiquidGlassWordmarkFooter
            wordmark={BRAND.name}
            brand={BRAND.name}
            brandHref="/"
            onBrandClick={() => onNavigate('/')}
            brandIcon={<AscendingPeakPrismMark />}
            title={BRAND.tagline}
            description={BRAND.footerSubcopy}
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
            copyright={`© ${year} ${BRAND.name} · 100% Client Ownership · Mobile-First Speed · Direct Lead Focus`}
            subscriptionNote="Enter your email for monthly website speed, Google SEO, and ad conversion playbooks."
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
