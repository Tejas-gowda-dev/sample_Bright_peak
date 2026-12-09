import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Layers } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_PEAK } from '../animations/gsapSetup';
import type { NavTarget, RoutePath } from '../data/siteData';
import type { NavigateOptions } from '../hooks/useRouter';
import { BrightPeakLogo } from './BrightPeakLogo';
import { GlassButton } from './ui/GlassButton';
import {
  LiquidNavbar,
  NimbusIcons,
  type LiquidNavItem,
} from './ui/liquid-glass-navbar';

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (to: NavTarget, options?: NavigateOptions) => void;
  scrolled: boolean;
  progress: number;
  reducedMotion: boolean;
}

export function Navbar({
  currentRoute,
  onNavigate,
  scrolled,
  progress,
  reducedMotion,
}: NavbarProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [isTabletOrBelow, setIsTabletOrBelow] = useState(false);
  const [industriesActive, setIndustriesActive] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (reducedMotion || !headerRef.current) return;
      gsap.from(headerRef.current, {
        y: -18,
        opacity: 0,
        duration: 0.65,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
      });
    },
    { scope: headerRef, dependencies: [reducedMotion] }
  );

  // Sync responsive tiers: mobile (<768px compact icons), tablet (768–1023px full pill + compact logo), desktop (1024px+ full)
  useEffect(() => {
    const mqMobile = window.matchMedia('(max-width: 767px)');
    const mqTablet = window.matchMedia('(max-width: 1023px)');
    const sync = () => {
      setIsMobile(mqMobile.matches);
      setIsTabletOrBelow(mqTablet.matches);
    };
    sync();
    mqMobile.addEventListener('change', sync);
    mqTablet.addEventListener('change', sync);
    return () => {
      mqMobile.removeEventListener('change', sync);
      mqTablet.removeEventListener('change', sync);
    };
  }, []);

  // Sync Industries highlight with URL hash when on Home
  useEffect(() => {
    if (currentRoute !== '/') {
      setIndustriesActive(false);
      return;
    }
    setIndustriesActive(window.location.hash === '#industries');
  }, [currentRoute]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: NavTarget,
    options?: NavigateOptions
  ) => {
    e.preventDefault();
    setIndustriesActive(options?.hash === 'industries');
    onNavigate(path, options);
  };

  // Semantic active route index (-1 on home top so aria-current stays strictly accurate)
  const routeNavIdx = useMemo(() => {
    if (currentRoute === '/' && industriesActive) return 1;
    switch (currentRoute) {
      case '/services':
        return 0;
      case '/about':
        return 2;
      case '/insights':
        return 3;
      default:
        return -1;
    }
  }, [currentRoute, industriesActive]);

  // Visual water droplet position inside the LiquidNavbar pill
  const liquidActiveIdx = routeNavIdx >= 0 ? routeNavIdx : 0;

  const liquidNavItems: LiquidNavItem[] = useMemo(
    () => [
      {
        label: 'Services',
        href: '/services',
        icon: <Layers className="w-[17px] h-[17px]" strokeWidth={1.8} />,
        fx: 'drop',
        onClick: () => {
          setIndustriesActive(false);
          onNavigate('/services');
        },
      },
      {
        label: 'Industries',
        href: '/#industries',
        icon: NimbusIcons.globe,
        fx: 'spin',
        onClick: () => {
          setIndustriesActive(true);
          onNavigate('/', { hash: 'industries' });
        },
      },
      {
        label: 'About',
        href: '/about',
        icon: NimbusIcons.home,
        fx: 'glow',
        onClick: () => {
          setIndustriesActive(false);
          onNavigate('/about');
        },
      },
      {
        label: 'Resources',
        href: '/insights',
        icon: <BookOpen className="w-[17px] h-[17px]" strokeWidth={1.8} />,
        fx: 'wave',
        onClick: () => {
          setIndustriesActive(false);
          onNavigate('/insights');
        },
      },
    ],
    [onNavigate]
  );

  return (
    <>
      {/* Subtle Top Viewport Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 inset-x-0 z-[51] h-[2px] bg-transparent overflow-hidden"
      >
        <div
          className="h-full bg-[#02998D] origin-left will-change-transform"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Floating Centered Navbar */}
      <header
        ref={headerRef}
        className="pointer-events-none fixed top-0 inset-x-0 z-50 px-2.5 sm:px-6 pt-2.5 sm:pt-4 text-[#011E25]"
      >
        <div
          className={`pointer-events-auto mx-auto rounded-full bg-white/78 backdrop-blur-xl border border-white/85 ring-1 ring-[#011E25]/[0.08] px-2.5 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 ease-peak ${
            scrolled
              ? 'max-w-[1080px] bg-white/86 shadow-[0_16px_42px_-12px_rgba(1,30,37,0.22),0_4px_12px_rgba(1,30,37,0.08)]'
              : 'max-w-[1220px] shadow-[0_12px_34px_-14px_rgba(1,30,37,0.16),0_2px_8px_rgba(1,30,37,0.06)]'
          }`}
        >
          <div className="relative flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
            {/* Zone 1: BrightPeak Logo (Compact emblem on mobile/tablet and on desktop scroll) */}
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              aria-label="BrightPeak Home"
              className="whitespace-nowrap shrink-0 pl-1 sm:pl-2 py-1 focus-visible:rounded-full"
            >
              <BrightPeakLogo variant="dark" compact={isTabletOrBelow || scrolled} />
            </a>

            {/* Zone 2: Same Waterline Liquid-Glass Navbar across Mobile, Tablet, and Desktop */}
            <div className="flex items-center justify-center min-w-0">
              <LiquidNavbar
                items={liquidNavItems}
                active={liquidActiveIdx}
                currentIndex={routeNavIdx}
                tone="light"
                compact={isMobile}
                sound={false}
                reducedMotion={reducedMotion}
                ariaLabel="Primary Navigation"
              />
            </div>

            {/* Zone 3: Matching Waterline Liquid-Glass CTA across Mobile, Tablet, and Desktop */}
            <div className="flex items-center shrink-0">
              <GlassButton
                as="a"
                tone="water"
                size={isTabletOrBelow || scrolled ? 'sm' : 'md'}
                href="#quick-inquiry"
                onClick={(e) => handleLinkClick(e, '#quick-inquiry')}
              >
                <span className="sm:hidden">Book</span>
                <span className="hidden sm:inline lg:hidden">Book a Call</span>
                <span className="hidden lg:inline">Book a Free Exploration Call</span>
              </GlassButton>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
