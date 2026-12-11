import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND, type NavTarget } from '../../data/siteData';
import { buildDirectWhatsAppHref, openExternalLinkSafely } from '../../utils/contact';
import { WhatsAppGlyph } from '../QuickWhatsAppQuiz';
import { GlassButton } from '../ui/GlassButton';

interface ScrollVideoSectionProps {
  onNavigate: (to: NavTarget, options?: { service?: string }) => void;
  reducedMotion: boolean;
}

interface VideoScene {
  id: string;
  start: number;
  end: number;
  title: string;
  subtitle: string;
}

const DESKTOP_VIDEO_SRC = '/assets/aistudio/scroll-animation-clean-1080p_bcc65af5.mp4';
const MOBILE_VIDEO_SRC = '/assets/aistudio/scroll-animation-mobile.mp4';
const VIDEO_POSTER = '/assets/aistudio/scroll-animation-poster.jpg';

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
    end: 0.17,
    title: 'Websites That Build Trust and Bring Customers',
    subtitle:
      'Every project begins by mapping your market, search demand, and customer intent into one connected digital foundation.',
  },
  {
    id: 'interfaces',
    start: 0.17,
    end: 0.36,
    title: 'Sharp Mobile-First Interfaces Crafted for Your Brand',
    subtitle:
      'Custom web and mobile experiences assemble around your business so visitors trust you immediately on every screen.',
  },
  {
    id: 'engineering',
    start: 0.36,
    end: 0.54,
    title: 'Clean Engineering and Fast Cloud Architecture',
    subtitle:
      'Under the surface, structured code, technical SEO, and high-speed hosting keep every page responsive and reliable.',
  },
  {
    id: 'conversion',
    start: 0.54,
    end: 0.70,
    title: 'Seamless Storefronts and Direct Lead Capture',
    subtitle:
      'Product showcases, booking flows, and instant WhatsApp and call actions turn browsing visitors into real inquiries.',
  },
  {
    id: 'growth',
    start: 0.70,
    end: 0.86,
    title: 'Search Visibility and Performance Ads That Scale',
    subtitle:
      'Google SEO, Google Search Ads, and Meta campaigns drive measurable traffic and compounding customer growth.',
  },
  {
    id: 'ownership',
    start: 0.86,
    end: 1.01,
    title: 'One Unified Growth Engine Owned Completely by You',
    subtitle:
      'Your domain, website, analytics, and ad accounts lock together into one continuous system with full client ownership.',
  },
];

function clamp(v: number, min: number, max: number) {
  return v < min ? min : v > max ? max : v;
}

/**
 * Calculates smooth scene opacity and vertical offset based on normalized scroll progress (0..1)
 * so titles appear and transition seamlessly scene by scene.
 */
function getSceneMotion(progress: number, scene: VideoScene, index: number, total: number) {
  const span = scene.end - scene.start;
  const fadeInWindow = index === 0 ? 0.01 : Math.min(0.045, span * 0.28);
  const fadeOutWindow = index === total - 1 ? 0.01 : Math.min(0.045, span * 0.28);

  if (progress < scene.start - fadeInWindow || progress > scene.end + fadeOutWindow) {
    return { opacity: 0, translateY: 20, active: false };
  }

  let opacity = 1;
  let translateY = 0;

  if (index > 0 && progress < scene.start + fadeInWindow) {
    const t = clamp((progress - (scene.start - fadeInWindow)) / (fadeInWindow * 2), 0, 1);
    const eased = t * t * (3 - 2 * t);
    opacity = eased;
    translateY = (1 - eased) * 18;
  } else if (index < total - 1 && progress > scene.end - fadeOutWindow) {
    const t = clamp((scene.end + fadeOutWindow - progress) / (fadeOutWindow * 2), 0, 1);
    const eased = t * t * (3 - 2 * t);
    opacity = eased;
    translateY = (1 - eased) * -14;
  }

  const active = progress >= scene.start && progress < scene.end;
  return { opacity, translateY, active };
}

export function ScrollVideoSection({ onNavigate, reducedMotion }: ScrollVideoSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const initialSrc = isCompactOrTouchDevice() ? MOBILE_VIDEO_SRC : DESKTOP_VIDEO_SRC;
  const [videoUrl, setVideoUrl] = useState<string>(initialSrc);
  const [progress, setProgress] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);

  // Mutable animation refs for smooth damped video frame scrubbing
  const targetProgressRef = useRef<number>(0);
  const smoothProgressRef = useRef<number>(0);
  const durationRef = useRef<number>(15);
  const rafRef = useRef<number>(0);
  const isCompactRef = useRef<boolean>(isCompactOrTouchDevice());

  // Preload the appropriate MP4 into an in-memory Blob URL so frame seeking has zero network latency
  useEffect(() => {
    const sourceUrl = isCompactOrTouchDevice() ? MOBILE_VIDEO_SRC : DESKTOP_VIDEO_SRC;
    isCompactRef.current = sourceUrl === MOBILE_VIDEO_SRC;
    setVideoUrl(sourceUrl);

    let revoked = false;
    let objectUrl: string | null = null;
    const controller = new AbortController();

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
        // Keep direct source fallback if fetch is aborted or asset is missing
      });

    return () => {
      revoked = true;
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

    updateScrollTarget();
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('resize', updateScrollTarget, { passive: true });

    return () => {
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

  const handleDirectWhatsApp = () => {
    const href = buildDirectWhatsAppHref(
      BRAND.whatsappNumber,
      "Hi! I'd like to schedule a Free Website & Growth Audit for my business."
    );
    openExternalLinkSafely(href);
  };

  return (
    <section
      id="scroll-story"
      aria-label="Interactive Scroll-Controlled Digital Growth Sequence"
      ref={containerRef}
      className="relative w-full h-[260vh] sm:h-[300vh] lg:h-[420vh] bg-[#CBDCD7] text-[#011E25]"
    >
      {/* Sticky Full-Viewport Stage with Tight Mobile/Tablet Grouping & Full Desktop Stage */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col justify-center lg:justify-between gap-4 sm:gap-6 lg:gap-0 pt-20 pb-20 sm:pt-24 sm:pb-24 lg:pt-0 lg:pb-0 bg-[#CBDCD7]">
        {/* Pulled-Back 16:9 Scroll Video Stage */}
        <div className="pointer-events-none relative lg:absolute lg:inset-0 flex-none lg:flex-1 flex items-center justify-center overflow-hidden">
          <div className="relative aspect-video w-[min(104vw,calc(40dvh*16/9))] sm:w-[min(86vw,calc(44dvh*16/9))] lg:w-[min(82vw,calc(82dvh*16/9),1220px)] lg:translate-x-[5%] lg:-translate-y-[2%] overflow-hidden shrink-0">
            <video
              ref={videoRef}
              src={videoUrl}
              poster={VIDEO_POSTER}
              muted
              playsInline
              preload="auto"
              onLoadedMetadata={syncInitialVideoFrame}
              onLoadedData={syncInitialVideoFrame}
              onCanPlay={() => setIsReady(true)}
              className={`w-full h-full object-contain transition-opacity duration-500 ${
                isReady ? 'opacity-100' : 'opacity-95'
              }`}
            />
            {/* Soft Inset Studio Edge Feathering into Solid #CBDCD7 Canvas */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[2px] shadow-[inset_0_0_36px_20px_#CBDCD7] sm:shadow-[inset_0_0_58px_32px_#CBDCD7] lg:shadow-[inset_0_0_92px_48px_#CBDCD7]"
            />
          </div>
        </div>

        {/* Scene-by-Scene Typography: Snugly Below Video on Mobile/Tablet, Lower-Left Margin on Desktop */}
        <div className="relative z-10 shrink-0 lg:flex-1 lg:min-h-0 max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:pt-24 lg:pb-14 flex items-start lg:items-end">
          <div className="relative w-full max-w-lg min-h-[220px] sm:min-h-[210px] lg:min-h-[220px]">
            {VIDEO_SCENES.map((scene, idx) => {
              const { opacity, translateY, active } = getSceneMotion(
                progress,
                scene,
                idx,
                VIDEO_SCENES.length
              );

              return (
                <div
                  key={scene.id}
                  aria-hidden={!active}
                  className={`absolute inset-x-0 top-0 lg:top-auto lg:bottom-0 flex flex-col text-left ${
                    active ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                  style={{
                    opacity,
                    transform: `translate3d(0, ${translateY.toFixed(1)}px, 0)`,
                    willChange: 'transform, opacity',
                  }}
                >
                  {idx === 0 ? (
                    <h1
                      className="font-[Sora] text-2xl sm:text-4xl lg:text-[40px] font-semibold tracking-normal leading-[1.14] text-[#011E25]"
                      style={{ textShadow: '0 2px 18px rgba(203, 220, 215, 0.94)' }}
                    >
                      {scene.title}
                    </h1>
                  ) : (
                    <h2
                      className="font-[Sora] text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-normal leading-[1.15] text-[#011E25]"
                      style={{ textShadow: '0 2px 18px rgba(203, 220, 215, 0.94)' }}
                    >
                      {scene.title}
                    </h2>
                  )}

                  <p
                    className="mt-3 text-sm sm:text-base leading-relaxed text-[#011E25]/85 max-w-md font-medium"
                    style={{ textShadow: '0 1px 14px rgba(203, 220, 215, 0.96)' }}
                  >
                    {scene.subtitle}
                  </p>

                  {(idx === 0 || idx === VIDEO_SCENES.length - 1) && (
                    <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <GlassButton
                        as="a"
                        tone="teal"
                        size="md"
                        href="#quick-inquiry"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('#quick-inquiry');
                        }}
                      >
                        <span>Get a Free Website and Growth Audit</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </GlassButton>

                      <GlassButton
                        tone="water"
                        size="md"
                        onClick={handleDirectWhatsApp}
                      >
                        <WhatsAppGlyph className="w-4 h-4 text-[#02998D] shrink-0" />
                        <span>Chat on WhatsApp</span>
                      </GlassButton>
                    </div>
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
