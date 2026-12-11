import { useEffect, useRef, useState } from 'react';

interface ScrollVideoSectionProps {
  reducedMotion: boolean;
}

interface VideoScene {
  id: string;
  start: number;
  end: number;
  title: string;
  subtitle?: string;
  isMantra?: boolean;
}

const DESKTOP_VIDEO_SRC = '/assets/aistudio/scroll-animation-desktop.mp4';
const MOBILE_VIDEO_SRC = '/assets/aistudio/scroll-animation-mobile.mp4';
const VIDEO_POSTER = '/assets/aistudio/scroll-animation-poster.webp';

function isCompactOrTouchDevice() {
  if (typeof window === 'undefined') return false;
  return (
    window.innerWidth < 1024 ||
    Boolean(window.matchMedia?.('(pointer: coarse)').matches)
  );
}

const VIDEO_SCENES: VideoScene[] = [
  {
    id: 'foundation',
    start: 0.0,
    end: 0.34,
    title: 'Websites That Build Trust and Bring Customers',
    subtitle:
      'Every project begins by mapping your market, search demand, and customer intent into one connected digital foundation.',
  },
  {
    id: 'growth',
    start: 0.34,
    end: 0.68,
    title: 'Search Visibility and Performance Ads That Scale',
    subtitle:
      'Google SEO, Google Search Ads, and Meta campaigns drive measurable traffic and compounding customer growth.',
  },
  {
    id: 'mantra',
    start: 0.68,
    end: 1.01,
    title: 'BUILD | GROW | ACHIEVE',
    isMantra: true,
  },
];

function clamp(v: number, min: number, max: number) {
  return v < min ? min : v > max ? max : v;
}

/**
 * Strictly disjoint scene motion: every scene fades out completely BEFORE its
 * boundary and the next scene fades in strictly AFTER its boundary, guaranteeing
 * zero overlapping words at any scroll position.
 */
function getSceneMotion(progress: number, scene: VideoScene, index: number, total: number) {
  const span = scene.end - scene.start;
  const gap = 0.01;
  const fadeWindow = Math.min(0.032, (span - gap * 2) * 0.25);

  const inStart = index === 0 ? scene.start : scene.start + gap;
  const outEnd = index === total - 1 ? scene.end : scene.end - gap;

  if (progress < inStart || progress >= outEnd) {
    return { opacity: 0, translateY: 0, visible: false, active: false };
  }

  let opacity = 1;
  let translateY = 0;

  if (index > 0 && progress < inStart + fadeWindow) {
    const t = clamp((progress - inStart) / fadeWindow, 0, 1);
    const eased = t * t * (3 - 2 * t);
    opacity = eased;
    translateY = (1 - eased) * 14;
  } else if (index < total - 1 && progress > outEnd - fadeWindow) {
    const t = clamp((outEnd - progress) / fadeWindow, 0, 1);
    const eased = t * t * (3 - 2 * t);
    opacity = eased;
    translateY = (1 - eased) * -10;
  }

  const visible = opacity > 0.001;
  const active = progress >= scene.start && progress < scene.end;
  return { opacity, translateY, visible, active };
}

export function ScrollVideoSection({ reducedMotion }: ScrollVideoSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [videoUrl, setVideoUrl] = useState<string | undefined>(undefined);
  const [progress, setProgress] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);

  // Mutable animation refs for smooth damped video frame scrubbing
  const targetProgressRef = useRef<number>(0);
  const smoothProgressRef = useRef<number>(0);
  const durationRef = useRef<number>(15);
  const rafRef = useRef<number>(0);
  const isCompactRef = useRef<boolean>(isCompactOrTouchDevice());

  // Defer video network download until first user interaction (scroll/touch/pointer) or idle
  // so initial LCP paints instantly from the 18KB WebP poster with zero enormous initial payload.
  useEffect(() => {
    const sourceUrl = isCompactOrTouchDevice() ? MOBILE_VIDEO_SRC : DESKTOP_VIDEO_SRC;
    isCompactRef.current = sourceUrl === MOBILE_VIDEO_SRC;

    let revoked = false;
    let started = false;
    let objectUrl: string | null = null;
    const controller = new AbortController();

    const loadVideoOnce = () => {
      if (started || revoked) return;
      started = true;
      window.removeEventListener('scroll', loadVideoOnce);
      window.removeEventListener('wheel', loadVideoOnce);
      window.removeEventListener('touchstart', loadVideoOnce);
      window.removeEventListener('pointerdown', loadVideoOnce);
      window.removeEventListener('keydown', loadVideoOnce);

      fetch(sourceUrl, { signal: controller.signal })
        .then((res) => {
          const contentType = res.headers.get('content-type') || '';
          if (!res.ok || !contentType.toLowerCase().startsWith('video/')) {
            return Promise.reject(new Error('Video asset unavailable'));
          }
          return res.blob();
        })
        .then((blob) => {
          if (revoked) return;
          objectUrl = URL.createObjectURL(blob);
          setVideoUrl(objectUrl);
        })
        .catch(() => {
          if (!revoked) {
            setVideoUrl(sourceUrl);
          }
        });
    };

    window.addEventListener('scroll', loadVideoOnce, { passive: true });
    window.addEventListener('wheel', loadVideoOnce, { passive: true });
    window.addEventListener('touchstart', loadVideoOnce, { passive: true });
    window.addEventListener('pointerdown', loadVideoOnce, { passive: true });
    window.addEventListener('keydown', loadVideoOnce, { passive: true });

    const idleTimer = window.setTimeout(loadVideoOnce, 3600);

    return () => {
      revoked = true;
      window.clearTimeout(idleTimer);
      window.removeEventListener('scroll', loadVideoOnce);
      window.removeEventListener('wheel', loadVideoOnce);
      window.removeEventListener('touchstart', loadVideoOnce);
      window.removeEventListener('pointerdown', loadVideoOnce);
      window.removeEventListener('keydown', loadVideoOnce);
      controller.abort();
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, []);

  // Unlock frame-accurate seeking on mobile Safari upon first user interaction
  useEffect(() => {
    let unlocked = false;
    const unlockVideo = () => {
      if (unlocked) return;
      const video = videoRef.current;
      if (!video || video.readyState < 1) return;
      unlocked = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            video.pause();
          })
          .catch(() => {
            unlocked = false;
          });
      } else {
        video.pause();
      }
    };

    window.addEventListener('touchstart', unlockVideo, { passive: true });
    window.addEventListener('pointerdown', unlockVideo, { passive: true });
    return () => {
      window.removeEventListener('touchstart', unlockVideo);
      window.removeEventListener('pointerdown', unlockVideo);
    };
  }, []);

  // Demand-driven scroll scrubbing loop: only runs RAF while scrolling or settling
  useEffect(() => {
    const startLoop = () => {
      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(tick);
    };

    const updateScrollTarget = () => {
      isCompactRef.current = isCompactOrTouchDevice();
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const scrollableDistance = Math.max(1, rect.height - window.innerHeight);
      const scrolled = clamp(-rect.top, 0, scrollableDistance);
      targetProgressRef.current = clamp(scrolled / scrollableDistance, 0, 1);
      startLoop();
    };

    const tick = () => {
      rafRef.current = 0;
      const target = targetProgressRef.current;
      const current = smoothProgressRef.current;
      const compact = isCompactRef.current;
      const lerpFactor = reducedMotion ? 1 : compact ? 0.28 : 0.16;
      const diff = target - current;
      const next = Math.abs(diff) < 0.0008 ? target : current + diff * lerpFactor;

      smoothProgressRef.current = next;
      const stateThreshold = compact ? 0.0035 : 0.0018;
      setProgress((prev) =>
        Math.abs(prev - next) > stateThreshold || next === target ? next : prev
      );

      let needsVideoSync = false;
      const video = videoRef.current;
      if (video && video.readyState >= 2) {
        const dur =
          Number.isFinite(video.duration) && video.duration > 0
            ? video.duration
            : durationRef.current;
        const desiredTime = clamp(next * dur, 0, Math.max(0, dur - 0.02));
        const seekThreshold = compact ? 0.028 : 0.015;
        const timeDelta = Math.abs(video.currentTime - desiredTime);
        if (timeDelta > seekThreshold) {
          needsVideoSync = true;
          if (!video.seeking) {
            try {
              video.currentTime = desiredTime;
            } catch {
              // Ignore transient DOM readiness errors
            }
          }
        }
      }

      if (Math.abs(target - next) >= 0.0008 || needsVideoSync) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    const initialMeasureRaf = window.requestAnimationFrame(updateScrollTarget);
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('resize', updateScrollTarget, { passive: true });

    return () => {
      window.cancelAnimationFrame(initialMeasureRaf);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('resize', updateScrollTarget);
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [reducedMotion]);

  const syncInitialVideoFrame = () => {
    const video = videoRef.current;
    if (!video) return;
    if (Number.isFinite(video.duration) && video.duration > 0) {
      durationRef.current = video.duration;
    }
    video.pause();
    try {
      const targetTime = clamp(
        smoothProgressRef.current * durationRef.current,
        0,
        Math.max(0, durationRef.current - 0.02)
      );
      video.currentTime = targetTime === 0 ? 0.001 : targetTime;
    } catch {
      // Ignore initial seek errors
    }
    setIsReady(true);
  };

  return (
    <section
      id="scroll-story"
      aria-label="Interactive Scroll-Controlled Digital Growth Sequence"
      ref={containerRef}
      className="relative w-full h-[260vh] sm:h-[300vh] lg:h-[420vh] bg-[#CBDCD7] text-[#011E25]"
    >
      {/* Sticky Full-Viewport Stage: Dedicated Video Zone Above, Dedicated Typography Zone Below */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-between gap-3 sm:gap-4 pt-20 pb-20 sm:pt-24 sm:pb-20 lg:pt-24 lg:pb-12 bg-[#CBDCD7]">
        {/* Pulled-Back Centered 16:9 Scroll Video Stage */}
        <div className="pointer-events-none flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden px-2 sm:px-6 lg:px-10">
          <div className="relative aspect-video w-[min(98vw,calc(54dvh*16/9))] sm:w-[min(86vw,calc(56dvh*16/9))] lg:w-[min(78vw,calc(62dvh*16/9),1120px)] max-h-full overflow-hidden shrink-0">
            {/* Instant 18KB WebP LCP Hero Visual */}
            <img
              src={VIDEO_POSTER}
              alt=""
              width={1280}
              height={720}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="absolute inset-0 w-full h-full object-contain"
            />
            {videoUrl && (
              <video
                ref={videoRef}
                src={videoUrl}
                muted
                playsInline
                preload="auto"
                onLoadedMetadata={syncInitialVideoFrame}
                onLoadedData={syncInitialVideoFrame}
                onCanPlay={() => setIsReady(true)}
                className={`relative w-full h-full object-contain transition-opacity duration-300 ${
                  isReady ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}
            {/* Soft Inset Studio Edge Feathering into Solid #CBDCD7 Canvas */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[2px] shadow-[inset_0_0_36px_20px_#CBDCD7] sm:shadow-[inset_0_0_58px_32px_#CBDCD7] lg:shadow-[inset_0_0_92px_48px_#CBDCD7]"
            />
          </div>
        </div>

        {/* Dedicated Full-Width Scene-by-Scene Typography Strictly Below Video (Zero Overlap) */}
        <div className="relative z-10 shrink-0 w-full px-5 sm:px-8 lg:px-12 flex items-center justify-center">
          <div className="relative w-full min-h-[124px] sm:min-h-[116px] lg:min-h-[108px] flex items-center justify-center">
            {VIDEO_SCENES.map((scene, idx) => {
              const { opacity, translateY, visible, active } = getSceneMotion(
                progress,
                scene,
                idx,
                VIDEO_SCENES.length
              );

              return (
                <div
                  key={scene.id}
                  aria-hidden={!active}
                  className={`absolute inset-0 w-full flex flex-col items-center justify-center text-center ${
                    visible ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                  style={{
                    opacity,
                    visibility: visible ? 'visible' : 'hidden',
                    transform: reducedMotion
                      ? 'none'
                      : `translate3d(0, ${translateY.toFixed(1)}px, 0)`,
                    willChange: 'transform, opacity',
                  }}
                >
                  {scene.isMantra ? (
                    <h2 className="w-full font-[Sora] flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 gap-y-1 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[0.14em] leading-tight text-[#011E25]">
                      <span>BUILD</span>
                      <span aria-hidden="true" className="font-normal text-[#02998D]">
                        |
                      </span>
                      <span>GROW</span>
                      <span aria-hidden="true" className="font-normal text-[#02998D]">
                        |
                      </span>
                      <span>ACHIEVE</span>
                    </h2>
                  ) : (
                    <>
                      {idx === 0 ? (
                        <h1 className="w-full font-[Sora] text-2xl sm:text-3xl lg:text-[38px] font-semibold tracking-normal leading-[1.16] text-[#011E25]">
                          {scene.title}
                        </h1>
                      ) : (
                        <h2 className="w-full font-[Sora] text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-normal leading-[1.16] text-[#011E25]">
                          {scene.title}
                        </h2>
                      )}

                      {scene.subtitle && (
                        <p className="mt-2.5 sm:mt-3 w-full text-sm sm:text-base leading-relaxed text-[#011E25]/85 font-medium">
                          {scene.subtitle}
                        </p>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
