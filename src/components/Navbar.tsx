import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Layers, Menu, X } from 'lucide-react';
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
  const [bookSelected, setBookSelected] = useState(false);
  const [navVisible, setNavVisible] = useState(true);

  const headerInnerRef = useRef<HTMLDivElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const lastScrollYRef = useRef<number>(0);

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

  // Scroll-direction auto-hide on scroll down, reveal immediately on scroll up
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;

      if (mobileMenuOpen) {
        setNavVisible(true);
        lastScrollYRef.current = currentY;
        return;
      }

      if (currentY <= 60) {
        setNavVisible(true);
        lastScrollYRef.current = currentY;
        return;
      }

      if (delta > 6 && currentY > 80) {
        setNavVisible(false);
        lastScrollYRef.current = currentY;
      } else if (delta < -4) {
        setNavVisible(true);
        lastScrollYRef.current = currentY;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  // Close mobile menu on Escape, outside click, or resize above mobile breakpoint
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
    const mqDesktop = window.matchMedia('(min-width: 768px)');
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

  // Reset Book a Call droplet state, close mobile menu, and show header on route change
  useEffect(() => {
    setBookSelected(false);
    setMobileMenuOpen(false);
    setNavVisible(true);
  }, [currentRoute]);

  // Map current route directly onto the Waterline LiquidNavbar items
  const routeNavIdx = useMemo(() => {
    switch (currentRoute) {
      case '/':
        return 0;
      case '/services':
        return 1;
      case '/industries':
        return 2;
      case '/about':
        return 3;
      case '/insights':
        return 4;
      default:
        return -1;
    }
  }, [currentRoute]);

  // When Book a Call is clicked, move the liquid-glass droplet directly onto index 5
  const activeNavIdx = bookSelected ? 5 : routeNavIdx;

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
      {
        label: 'Resources',
        href: '/insights',
        icon: <BookOpen className="w-[18px] h-[18px]" strokeWidth={1.8} />,
        fx: 'pop',
      },
      {
        label: 'Book a Call',
        href: '#quick-inquiry',
        icon: NimbusIcons.plane,
        fx: 'plane',
      },
    ],
    []
  );

  const handleNavChange = (index: number) => {
    setMobileMenuOpen(false);
    switch (index) {
      case 0:
        setBookSelected(false);
        onNavigate('/');
        break;
      case 1:
        setBookSelected(false);
        onNavigate('/services');
        break;
      case 2:
        setBookSelected(false);
        onNavigate('/industries');
        break;
      case 3:
        setBookSelected(false);
        onNavigate('/about');
        break;
      case 4:
        setBookSelected(false);
        onNavigate('/insights');
        break;
      case 5:
        setBookSelected(true);
        onNavigate('#quick-inquiry');
        break;
      default:
        break;
    }
  };

  const isHeaderShown = navVisible || mobileMenuOpen;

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

      {/* Floating Header: Auto-hides on Scroll Down, Reveals on Scroll Up */}
      <header
        className={`pointer-events-none fixed top-0 inset-x-0 z-50 px-3 sm:px-6 lg:px-8 pt-3.5 sm:pt-5 text-[#011E25] transition-[transform,opacity] duration-300 ease-peak ${
          isHeaderShown
            ? 'translate-y-0 opacity-100'
            : '-translate-y-[120%] opacity-0'
        }`}
      >
        <div
          ref={headerInnerRef}
          className="max-w-[1360px] mx-auto w-full flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-2 sm:gap-4"
        >
          {/* Company Logo (Left) */}
          <div className="pointer-events-auto flex items-center justify-start shrink-0">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                setBookSelected(false);
                setMobileMenuOpen(false);
                onNavigate('/');
              }}
              aria-label="BrightPeak Home"
              className="inline-flex items-center py-1.5 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#02998D] rounded-lg"
            >
              <BrightPeakLogo variant="dark" compact={false} />
            </a>
          </div>

          {/* Desktop & Tablet Standalone Waterline Liquid-Glass Navbar */}
          <div className="hidden md:flex pointer-events-auto items-center justify-center max-w-full min-w-0">
            <LiquidNavbar
              items={liquidNavItems}
              active={activeNavIdx}
              currentIndex={activeNavIdx}
              onChange={handleNavChange}
              tone="light"
              compact={false}
              sound={false}
              reducedMotion={reducedMotion}
              ariaLabel="Primary Navigation"
            />
          </div>

          {/* Right Grid Balance Spacer on Desktop so LiquidNavbar stays dead-center */}
          <div className="hidden lg:block" aria-hidden="true" />

          {/* Mobile 3-Line Liquid-Glass Menu Trigger + Dropdown Panel */}
          <div
            ref={mobileMenuRef}
            className="md:hidden pointer-events-auto relative flex items-center justify-end"
          >
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-liquid-glass-nav"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="waterline-btn waterline-btn-water inline-flex items-center justify-center w-11 h-11 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#02998D]"
            >
              <span className="relative z-10 inline-flex items-center justify-center text-[#011E25]">
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" strokeWidth={2} />
                ) : (
                  <Menu className="w-5 h-5" strokeWidth={2} />
                )}
              </span>
            </button>

            {/* Mobile Liquid-Glass Navigation Menu */}
            {mobileMenuOpen && (
              <nav
                id="mobile-liquid-glass-nav"
                aria-label="Mobile Primary Navigation"
                className="absolute right-0 top-[calc(100%+12px)] w-[min(300px,calc(100vw-1.5rem))] rounded-[26px] bg-white/38 backdrop-blur-2xl backdrop-saturate-[190%] border border-white/80 p-2.5 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),inset_0_-2px_10px_rgba(2,153,141,0.16),0_22px_54px_-16px_rgba(1,30,37,0.34)] animate-[fadeIn_180ms_cubic-bezier(0.16,1,0.3,1)]"
              >
                <div className="flex flex-col gap-1.5">
                  {liquidNavItems.map((item, idx) => {
                    const isActive = idx === activeNavIdx;
                    const isBookCta = idx === 5;
                    return (
                      <a
                        key={item.label}
                        href={item.href ?? '#'}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavChange(idx);
                        }}
                        className={`relative flex items-center gap-3 min-h-[46px] px-4 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                          isActive
                            ? 'waterline-btn-water font-semibold text-[#011E25]'
                            : isBookCta
                              ? 'waterline-btn-teal text-white font-semibold mt-1'
                              : 'text-[#011E25]/80 hover:text-[#011E25] hover:bg-white/45'
                        }`}
                      >
                        {item.icon && (
                          <span
                            className={`inline-flex items-center justify-center shrink-0 ${
                              isBookCta && !isActive ? 'text-white' : 'text-[#02998D]'
                            }`}
                          >
                            {item.icon}
                          </span>
                        )}
                        <span>{item.label}</span>
                      </a>
                    );
                  })}
                </div>
              </nav>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
