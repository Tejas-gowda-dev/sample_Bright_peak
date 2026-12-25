import { useEffect, useMemo, useRef, useState } from 'react';
import { Layers, Menu, PhoneCall, X } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_PEAK } from '../animations/gsapSetup';
import type { NavTarget, RoutePath } from '../data/siteData';
import type { NavigateOptions } from '../hooks/useRouter';
import { BrightPeakLogo } from './BrightPeakLogo';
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
  progress,
  reducedMotion,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const headerInnerRef = useRef<HTMLDivElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  useGSAP(
    () => {
      if (reducedMotion || !headerInnerRef.current) return;
      gsap.from(headerInnerRef.current, {
        y: -18,
        opacity: 0,
        duration: 0.65,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
      });
    },
    { scope: headerInnerRef, dependencies: [reducedMotion] }
  );

  // Close mobile/tablet menu on Escape, outside click, or resize into desktop breakpoint
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handlePointerDown = (e: MouseEvent) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(e.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const handleDesktopMatch = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    mqDesktop.addEventListener('change', handleDesktopMatch);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      mqDesktop.removeEventListener('change', handleDesktopMatch);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  // Map primary routes onto the centered Waterline LiquidNavbar items
  const activeNavIdx = useMemo(() => {
    switch (currentRoute) {
      case '/':
        return 0;
      case '/services':
        return 1;
      case '/industries':
        return 2;
      case '/about':
        return 3;
      default:
        return -1;
    }
  }, [currentRoute]);

  const liquidNavItems: LiquidNavItem[] = useMemo(
    () => [
      {
        label: 'Home',
        href: '/',
        icon: NimbusIcons.home,
        fx: 'glow',
      },
      {
        label: 'Services',
        href: '/services',
        icon: <Layers className="w-[18px] h-[18px]" strokeWidth={1.8} />,
        fx: 'drop',
      },
      {
        label: 'Industries',
        href: '/industries',
        icon: NimbusIcons.globe,
        fx: 'spin',
      },
      {
        label: 'About',
        href: '/about',
        icon: NimbusIcons.user,
        fx: 'wave',
      },
    ],
    []
  );

  const bookCallNavItems: LiquidNavItem[] = useMemo(
    () => [
      {
        label: 'Book a Call',
        href: '/book-a-call',
        icon: (
          <PhoneCall
            className={`w-[14px] h-[14px] sm:w-[16px] sm:h-[16px] lg:w-[17px] lg:h-[17px] ${reducedMotion ? '' : 'icon-ring-motion'}`}
            strokeWidth={1.8}
          />
        ),
        fx: 'none',
      },
    ],
    [reducedMotion]
  );

  const navigateByIndex = (index: number) => {
    switch (index) {
      case 0:
        onNavigate('/');
        break;
      case 1:
        onNavigate('/services');
        break;
      case 2:
        onNavigate('/industries');
        break;
      case 3:
        onNavigate('/about');
        break;
      default:
        break;
    }
  };

  const handleDesktopNavChange = (index: number) => {
    setMobileMenuOpen(false);
    navigateByIndex(index);
  };

  const handleMobileNavChange = (index: number) => {
    navigateByIndex(index);
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    // Brief delay lets the Waterline liquid droplet glide before closing the menu
    closeTimerRef.current = window.setTimeout(() => {
      setMobileMenuOpen(false);
    }, reducedMotion ? 0 : 210);
  };

  const handleBookCallClick = () => {
    setMobileMenuOpen(false);
    onNavigate('/book-a-call');
  };

  const isBookCallActive = currentRoute === '/book-a-call';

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

      {/* Persistent Floating Header */}
      <header className="pointer-events-none fixed top-0 inset-x-0 z-50 px-2 min-[380px]:px-3 sm:px-6 lg:px-8 pt-3 sm:pt-5 text-[#011E25]">
        <div
          ref={headerInnerRef}
          className="max-w-[1360px] mx-auto w-full flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-1 min-[380px]:gap-2 sm:gap-4"
        >
          {/* Company Logo (Left) */}
          <div className="pointer-events-auto flex items-center justify-start shrink-0 min-w-0">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigate('/');
              }}
              aria-label="BrightPeak Home"
              className="inline-flex items-center py-1 pr-1 sm:pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#02998D] rounded-lg"
            >
              <BrightPeakLogo
                variant="dark"
                compact={false}
                className="scale-[0.8] origin-left min-[360px]:scale-[0.9] min-[420px]:scale-100"
              />
            </a>
          </div>

          {/* Desktop & Laptop Standalone Waterline Liquid-Glass Navbar */}
          <div className="hidden lg:flex pointer-events-auto items-center justify-center max-w-full min-w-0">
            <LiquidNavbar
              items={liquidNavItems}
              active={activeNavIdx}
              currentIndex={activeNavIdx}
              onChange={handleDesktopNavChange}
              orientation="horizontal"
              tone="light"
              compact={false}
              sound={false}
              reducedMotion={reducedMotion}
              ariaLabel="Primary Navigation"
            />
          </div>

          {/* Book a Call (All Devices — Identical Active Liquid-Glass Design) + Mobile/Tablet Menu Trigger */}
          <div
            ref={mobileMenuRef}
            className="pointer-events-auto relative flex items-center justify-end gap-1.5 sm:gap-2 shrink-0"
          >
            <div className="book-call-nav">
              <LiquidNavbar
                items={bookCallNavItems}
                active={0}
                currentIndex={isBookCallActive ? 0 : -1}
                onChange={handleBookCallClick}
                orientation="horizontal"
                tone="light"
                compact={false}
                sound={false}
                reducedMotion={reducedMotion}
                ariaLabel="Book a Call"
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-liquid-glass-nav"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden relative inline-flex items-center justify-center w-9 h-9 min-[390px]:w-10 min-[390px]:h-10 sm:w-11 sm:h-11 rounded-full bg-white/18 backdrop-blur-[12px] backdrop-saturate-[1.25] backdrop-brightness-[1.08] text-[#011E25] shadow-[inset_0_1px_1px_rgba(255,255,255,0.82),inset_0_0_0_1px_rgba(255,255,255,0.28),0_12px_32px_-14px_rgba(1,30,37,0.42),0_2px_6px_rgba(1,30,37,0.08)] hover:bg-white/30 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#02998D]"
            >
              {mobileMenuOpen ? (
                <X className="w-[18px] h-[18px] sm:w-5 sm:h-5" strokeWidth={2} />
              ) : (
                <Menu className="w-[18px] h-[18px] sm:w-5 sm:h-5" strokeWidth={2} />
              )}
            </button>

            {/* Opened Menu: Exact Same Waterline WebGL Liquid-Glass Engine as Desktop */}
            {mobileMenuOpen && (
              <div
                id="mobile-liquid-glass-nav"
                className="lg:hidden absolute right-0 top-[calc(100%+12px)] animate-[fadeIn_180ms_cubic-bezier(0.16,1,0.3,1)]"
              >
                <LiquidNavbar
                  items={liquidNavItems}
                  active={activeNavIdx}
                  currentIndex={activeNavIdx}
                  onChange={handleMobileNavChange}
                  orientation="vertical"
                  tone="light"
                  compact={false}
                  sound={false}
                  reducedMotion={reducedMotion}
                  ariaLabel="Mobile Primary Navigation"
                />
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
