import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import type { Footer8Props } from './blocks/Footer8';

const LazyFooter8 = lazy(() =>
  import('./blocks/Footer8').then((mod) => ({ default: mod.Footer8 }))
);

export function Footer(props: Footer8Props) {
  const [shouldLoad, setShouldLoad] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (shouldLoad) return;
    const node = sentinelRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={sentinelRef}>
      {shouldLoad ? (
        <Suspense fallback={<div className="min-h-[420px] bg-white" aria-hidden="true" />}>
          <LazyFooter8 {...props} />
        </Suspense>
      ) : (
        <div className="min-h-[420px] bg-white" aria-hidden="true" />
      )}
    </div>
  );
}
