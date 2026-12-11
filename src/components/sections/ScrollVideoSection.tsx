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

const VIDEO_SRC = '/assets/aistudio/scroll-animation-clean-1080p_bcc65af5.mp4';
const VIDEO_POSTER = '/assets/aistudio/scroll-animation-poster.jpg';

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

  const [videoUrl, setVideoUrl] = useState<string>(VIDEO_SRC);
  const [progress, setProgress] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);

  // Mutable animation refs for 60fps damped video frame scrubbing
  const targetProgressRef = useRef<number>(0);
  const smoothProgressRef = useRef<number>(0);
  const durationRef = useRef<number>(15);
  const rafRef = useRef<number>(0);

  // Preload the MP4 into an in-memory Blob URL so frame seeking has zero network latency
  useEffect(() => {
    let revoked = false;
    let objectUrl: string | null = null;
    const controller = new AbortController();

    fetch(VIDEO_SRC, { signal: controller.signal })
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
        // Keep direct VIDEO_SRC fallback if fetch is aborted or asset is missing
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

  // Measure scroll progress through the tall pinned runway and drive a continuous damped RAF loop
  useEffect(() => {
    const updateScrollTarget = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const scrollableDistance = Math.max(1, rect.height - window.innerHeight);
      const scrolled = clamp(-rect.top, 0, scrollableDistance);
      targetProgressRef.current = clamp(scrolled / scrollableDistance, 0, 1);
    };

    const tick = () => {
      const target = targetProgressRef.current;
      const current = smoothProgressRef.current;
      const lerpFactor = reducedMotion ? 1 : 0.14;
      const next =
        Math.abs(target - current) < 0.0005 ? target : current + (target - current) * lerpFactor;

      smoothProgressRef.current = next;
      setProgress((prev) => (Math.abs(prev - next) > 0.0015 ? next : prev));

      const video = videoRef.current;
      if (video && video.readyState >= 2) {
        const dur =
          Number.isFinite(video.duration) && video.duration > 0
            ? video.duration
            : durationRef.current;
        const desiredTime = clamp(next * dur, 0, Math.max(0, dur - 0.02));
        if (!video.seeking && Math.abs(video.currentTime - desiredTime) > 0.012) {
          try {
            video.currentTime = desiredTime;
          } catch {
            // Ignore transient DOM readiness errors
          }
        }
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    updateScrollTarget();
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('resize', updateScrollTarget, { passive: true });
    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('resize', updateScrollTarget);
      window.cancelAnimationFrame(rafRef.current);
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
      className="relative w-full bg-[#D7E6E2] text-[#011E25]"
      style={{ height: '460vh' }}
    >
      {/* Sticky Full-Viewport Stage with Full-Bleed Background Video */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col justify-between bg-[#D7E6E2]">
        {/* Full-Screen Background Scroll-Controlled 1080p Video */}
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
          className={`pointer-events-none absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
            isReady ? 'opacity-100' : 'opacity-95'
          }`}
        />

        {/* Scene-by-Scene Typography Anchored Cleanly in Lower-Left Margin (No White Card Box, Center 3D Visual Unobstructed) */}
        <div className="relative z-10 flex-1 min-h-0 max-w-[1360px] w-full mx-auto px-5 sm:px-8 pt-24 pb-10 sm:pb-14 flex items-end">
          <div className="relative w-full max-w-lg min-h-[190px] sm:min-h-[220px]">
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
                  className={`absolute inset-x-0 bottom-0 flex flex-col text-left ${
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
                      style={{ textShadow: '0 2px 18px rgba(215, 230, 226, 0.92)' }}
                    >
                      {scene.title}
                    </h1>
                  ) : (
                    <h2
                      className="font-[Sora] text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-normal leading-[1.15] text-[#011E25]"
                      style={{ textShadow: '0 2px 18px rgba(215, 230, 226, 0.92)' }}
                    >
                      {scene.title}
                    </h2>
                  )}

                  <p
                    className="mt-3 text-sm sm:text-base leading-relaxed text-[#011E25]/85 max-w-md font-medium"
                    style={{ textShadow: '0 1px 14px rgba(215, 230, 226, 0.95)' }}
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
