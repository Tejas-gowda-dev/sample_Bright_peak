import { useEffect, useState } from 'react';

export interface ScrollState {
  progress: number;
  scrolled: boolean;
  showBackToTop: boolean;
}

export function useScrollProgress(): ScrollState {
  const [state, setState] = useState<ScrollState>({
    progress: 0,
    scrolled: false,
    showBackToTop: false,
  });

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      setState((prev) => {
        const scrolled = scrollY > 36;
        const showBackToTop = scrollY > 560;
        if (
          Math.abs(prev.progress - progress) < 0.002 &&
          prev.scrolled === scrolled &&
          prev.showBackToTop === showBackToTop
        ) {
          return prev;
        }
        return { progress, scrolled, showBackToTop };
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return state;
}
