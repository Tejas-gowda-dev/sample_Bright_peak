import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../animations/gsapSetup';

export function useLenis(disabled: boolean, routeKey: string) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const isCoarsePointer =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(pointer: coarse)').matches;

    if (disabled || isCoarsePointer) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [disabled]);

  useEffect(() => {
    const hashId = typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : '';

    if (lenisRef.current) {
      if (hashId) {
        const target = document.getElementById(hashId);
        if (target) {
          lenisRef.current.scrollTo(target, { offset: -96, immediate: false });
        }
      } else {
        lenisRef.current.scrollTo(0, { immediate: true });
      }
    }

    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(raf);
  }, [routeKey]);

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 0.9 });
    } else {
      window.scrollTo({ top: 0, behavior: disabled ? 'auto' : 'smooth' });
    }
  };

  return { lenisRef, scrollToTop };
}
