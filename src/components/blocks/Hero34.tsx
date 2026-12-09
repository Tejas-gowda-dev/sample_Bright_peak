import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Sparkles,
  Waves,
} from 'lucide-react';
import type { NavTarget } from '../../data/siteData';
import { GlassButton } from '../ui/GlassButton';
import { cn } from '../../lib/utils';

export interface OceanBreakPreset {
  id: string;
  index: string;
  name: string;
  serviceTitle: string;
  swellLabel: string;
  periodLabel: string;
  conditionTag: string;
  summary: string;
  /** Live ocean physics reshaped smoothly when this break is selected */
  physics: {
    amplitude: number;
    freqX: number;
    freqZ: number;
    speed: number;
    chop: number;
    pitch: number;
    shimmer: number;
    direction: number;
  };
}

const BRIGHTPEAK_BREAKS: OceanBreakPreset[] = [
  {
    id: 'web-design-development',
    index: '01',
    name: 'Web Design & Dev',
    serviceTitle: 'Web Design & Web Development',
    swellLabel: 'Clean Swell',
    periodLabel: 'Design · Speed',
    conditionTag: 'Conversion Ready',
    summary:
      'Clear, fast, mobile-friendly websites designed so visitors immediately trust your business and reach out.',
    physics: {
      amplitude: 34,
      freqX: 0.14,
      freqZ: 0.18,
      speed: 1.05,
      chop: 0.25,
      pitch: 0.42,
      shimmer: 0.85,
      direction: 0.2,
    },
  },
  {
    id: 'seo',
    index: '02',
    name: 'SEO',
    serviceTitle: 'Search Engine Optimization',
    swellLabel: 'Steady Tide',
    periodLabel: 'Google · Local',
    conditionTag: 'Organic Growth',
    summary:
      'Practical Google optimization that helps local and national customers find your business first—without paying for every click.',
    physics: {
      amplitude: 28,
      freqX: 0.1,
      freqZ: 0.13,
      speed: 0.78,
      chop: 0.16,
      pitch: 0.36,
      shimmer: 1.15,
      direction: 0.65,
    },
  },
  {
    id: 'social-media-marketing',
    index: '03',
    name: 'Social Media',
    serviceTitle: 'Social Media Marketing',
    swellLabel: 'Crest Pulse',
    periodLabel: 'Reels · Brand',
    conditionTag: 'Daily Trust',
    summary:
      'Consistent posts, short videos, and real community engagement that keep your brand top-of-mind with buyers.',
    physics: {
      amplitude: 42,
      freqX: 0.22,
      freqZ: 0.24,
      speed: 1.28,
      chop: 0.54,
      pitch: 0.46,
      shimmer: 1.05,
      direction: -0.38,
    },
  },
  {
    id: 'lead-generation',
    index: '04',
    name: 'Lead Generation',
    serviceTitle: 'Lead Generation',
    swellLabel: 'Flow Current',
    periodLabel: 'Funnels · Calls',
    conditionTag: 'Steady Inquiries',
    summary:
      'Focused landing pages, WhatsApp forms, and quick follow-ups that turn curious visitors into genuine sales conversations.',
    physics: {
      amplitude: 38,
      freqX: 0.19,
      freqZ: 0.3,
      speed: 1.55,
      chop: 0.44,
      pitch: 0.44,
      shimmer: 1.2,
      direction: -0.75,
    },
  },
  {
    id: 'ads-management',
    index: '05',
    name: 'Ads Management',
    serviceTitle: 'Ads Management',
    swellLabel: 'High Velocity',
    periodLabel: 'Meta · Google',
    conditionTag: 'Measured ROI',
    summary:
      'Well-managed Google, Instagram, and Facebook ad campaigns tracked to real calls and sales—not wasted clicks.',
    physics: {
      amplitude: 46,
      freqX: 0.25,
      freqZ: 0.28,
      speed: 1.72,
      chop: 0.6,
      pitch: 0.48,
      shimmer: 1.25,
      direction: 0.85,
    },
  },
];

interface Hero34Props {
  onNavigate: (to: NavTarget, options?: { service?: string }) => void;
  reducedMotion: boolean;
}

/**
 * "Hero 34" block pattern — Interactive forecast hero where each break smoothly reshapes
 * a glittering 3D-projected particle ocean directly over BrightPeak's transparent #F2F8F6 ground.
 */
export function Hero34({ onNavigate, reducedMotion }: Hero34Props) {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetPhysicsRef = useRef(BRIGHTPEAK_BREAKS[0].physics);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });

  const activeBreak = BRIGHTPEAK_BREAKS[activeIdx];

  useEffect(() => {
    targetPhysicsRef.current = BRIGHTPEAK_BREAKS[activeIdx].physics;
  }, [activeIdx]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const current = { ...targetPhysicsRef.current };

    // Grid resolution adapted to screen size for silky 60fps rendering
    let cols = 64;
    let rows = 34;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(320, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (width < 640) {
        cols = 38;
        rows = 24;
      } else if (width < 1024) {
        cols = 52;
        rows = 28;
      } else {
        cols = 68;
        rows = 34;
      }
    };

    resize();
    window.addEventListener('resize', resize);

    let time = 0;
    let lastTs = performance.now();

    const renderFrame = (ts: number) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      // Smooth damped interpolation toward the active break's ocean physics
      const target = targetPhysicsRef.current;
      const lerp = reducedMotion ? 1 : 1 - Math.exp(-3.8 * dt);
      current.amplitude += (target.amplitude - current.amplitude) * lerp;
      current.freqX += (target.freqX - current.freqX) * lerp;
      current.freqZ += (target.freqZ - current.freqZ) * lerp;
      current.speed += (target.speed - current.speed) * lerp;
      current.chop += (target.chop - current.chop) * lerp;
      current.pitch += (target.pitch - current.pitch) * lerp;
      current.shimmer += (target.shimmer - current.shimmer) * lerp;
      current.direction += (target.direction - current.direction) * lerp;

      if (!reducedMotion) {
        time += dt * current.speed;
      } else {
        time = 1.6;
      }

      ctx.clearRect(0, 0, width, height);

      const fov = Math.min(width, height) * 0.92;
      const horizonY = height * 0.44;
      const camZ = 420;
      const gridWidth = width * 1.48;
      const gridDepth = 760;

      const ptr = pointerRef.current;

      for (let r = rows - 1; r >= 0; r--) {
        const vNorm = r / (rows - 1); // 0 = near, 1 = far horizon
        const zWorld = 70 + vNorm * gridDepth;

        for (let c = 0; c < cols; c++) {
          const uNorm = c / (cols - 1) - 0.5;
          const xBase = uNorm * gridWidth;

          // Multi-layered swell + cross-chop equation reshaped per break
          const phasePrimary =
            c * current.freqX + r * current.freqZ * current.direction - time * 1.6;
          const phaseSecondary =
            c * (current.freqX * 1.75) - r * (current.freqZ * 1.2) + time * 1.1;
          const phaseRipple = (c + r) * 0.34 - time * 2.2;

          let yWave =
            Math.sin(phasePrimary) * current.amplitude +
            Math.cos(phaseSecondary) * (current.amplitude * 0.48 * current.chop) +
            Math.sin(phaseRipple) * (current.amplitude * 0.22);

          // Interactive pointer swell elevation
          if (ptr.active) {
            const dx = uNorm + 0.5 - ptr.x;
            const dy = 1 - vNorm - ptr.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 0.085) {
              const lift = (1 - distSq / 0.085) * 26;
              yWave += lift * Math.cos(Math.sqrt(distSq) * 18 - time * 4);
            }
          }

          // Perspective 3D projection
          const depth = zWorld + camZ * 0.15;
          const scale = fov / depth;
          const screenX = width * 0.5 + xBase * scale;
          const screenY =
            horizonY + (145 - yWave + zWorld * (current.pitch - 0.14)) * scale * 0.85;

          if (screenX < -20 || screenX > width + 20 || screenY < -20 || screenY > height + 20) {
            continue;
          }

          // Normalized crest height 0..1
          const crest = Math.max(
            0,
            Math.min(1, (yWave + current.amplitude * 1.35) / (current.amplitude * 2.7))
          );

          // Glittering specular sparkle near wave crests
          const glintSeed = Math.sin(c * 12.9898 + r * 78.233 + Math.floor(time * 7) * 0.7) * 43758.5453;
          const glintFrac = glintSeed - Math.floor(glintSeed);
          const isGlitter = crest > 0.64 && glintFrac > 0.94 - current.shimmer * 0.05;

          // Distance atmospheric fade so horizon dissolves cleanly into #F2F8F6
          const distanceAlpha = (1 - vNorm * 0.78) * (0.28 + crest * 0.66);
          const radius = Math.max(0.85, (1.1 + crest * 1.95) * scale * 0.72);

          if (isGlitter) {
            // Bright aqua/white sunlit glitter sparkle
            const glintRadius = radius * 1.75;
            ctx.fillStyle = `rgba(56, 211, 196, ${Math.min(0.95, distanceAlpha * 1.2)})`;
            ctx.beginPath();
            ctx.arc(screenX, screenY, glintRadius, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.95, distanceAlpha * 1.15)})`;
            ctx.beginPath();
            ctx.arc(screenX, screenY, glintRadius * 0.55, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // BrightPeak ocean-teal palette: #011E25 troughs -> #02998D swells -> #38D3C4 crests
            const red = Math.round(1 + crest * 55);
            const green = Math.round(30 + crest * 181);
            const blue = Math.round(37 + crest * 159);
            ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${distanceAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(screenX, screenY, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  const handleScrollServices = () => {
    const target = document.getElementById('services');
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      aria-label="BrightPeak Hero"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
          active: true,
        };
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      className="relative w-full min-h-[calc(100dvh-20px)] pt-[94px] sm:pt-[124px] pb-12 sm:pb-20 bg-white text-[#011E25] overflow-hidden border-b border-[#DCE8E4] flex flex-col justify-between"
    >
      {/* Full-Bleed Transparent Glittering Particle Ocean Canvas on Pure White Ground */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
        />
        {/* Gentle top & bottom white fade gradients so particles emerge cleanly from #FFFFFF */}
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-white via-white/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/75 to-transparent" />
      </div>

      {/* Top Editorial Hero Content */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-8 pt-2 sm:pt-8">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-white shadow-[0_6px_20px_rgba(1,30,37,0.06)] text-[11px] sm:text-xs font-semibold text-[#02998D] mb-5 sm:mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#02998D] shrink-0" aria-hidden="true" />
            <span>BrightPeak · Web &amp; Digital Solutions</span>
          </div>

          <h1 className="font-[Sora] font-semibold tracking-[-0.035em] leading-[1.04] text-[#011E25] text-[clamp(2.15rem,6.5vw,5rem)]">
            Strategy. Systems.{' '}
            <span className="text-[#02998D]">Growth.</span>
          </h1>

          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[18px] leading-[1.65] sm:leading-[1.68] text-[#354E52] max-w-2xl">
            You focus on running your business. We design your website, grow your Google and social
            presence, and run campaigns that bring in real customers.
          </p>

          {/* Dual Frosted Liquid-Glass Pill CTAs */}
          <div className="mt-7 sm:mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <GlassButton
              as="a"
              tone="teal"
              size="lg"
              href="#quick-inquiry"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#quick-inquiry');
              }}
              className="w-full sm:w-auto"
            >
              <span>Book a Free Exploration Call</span>
              <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/glass:translate-x-0.5" />
            </GlassButton>

            <GlassButton
              tone="light"
              size="lg"
              onClick={handleScrollServices}
              className="w-full sm:w-auto"
            >
              <span>Explore all services</span>
              <ChevronDown className="w-4 h-4 shrink-0 text-[#011E25] transition-transform duration-200 group-hover/glass:translate-y-0.5" />
            </GlassButton>
          </div>
        </div>
      </div>

      {/* Bottom Interactive 4-Break Particle Ocean Forecast Dock */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-8 mt-12 sm:mt-24 lg:mt-32">
        {/* Active Break Live Telemetry Readout */}
        <div className="mb-3.5 sm:mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-white/75 backdrop-blur-md border border-white/90 shadow-[0_10px_32px_rgba(1,30,37,0.06)] px-4 py-3.5 sm:px-5">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-1.5 sm:gap-3 text-xs sm:text-sm min-w-0">
            <span className="inline-flex items-center gap-1.5 font-[Sora] font-semibold text-[#02998D] shrink-0">
              <Waves className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                Break {activeBreak.index} · {activeBreak.swellLabel}
              </span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[#B8CFC9]">
              |
            </span>
            <span className="text-[#011E25] font-medium leading-snug">{activeBreak.summary}</span>
          </div>

          <GlassButton
            tone="light"
            size="sm"
            onClick={() => onNavigate('/services', { service: activeBreak.serviceTitle })}
            className="self-start sm:self-auto"
          >
            <span>Open {activeBreak.name}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#02998D] shrink-0" />
          </GlassButton>
        </div>

        {/* 5 Interactive Service Break Selectors — Each Reshapes the Live Glittering Ocean */}
        <div
          role="tablist"
          aria-label="Interactive service wave breaks"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3.5"
        >
          {BRIGHTPEAK_BREAKS.map((item, idx) => {
            const isActive = idx === activeIdx;
            const isLastOdd = idx === BRIGHTPEAK_BREAKS.length - 1;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                className={cn(
                  'group rounded-2xl p-3.5 sm:p-4 text-left backdrop-blur-md transition-all duration-200 cursor-pointer border',
                  isLastOdd && 'col-span-2 md:col-span-1',
                  isActive
                    ? 'bg-white/92 border-[#02998D] shadow-[0_14px_34px_rgba(2,153,141,0.16)] -translate-y-0.5'
                    : 'bg-white/65 border-white/85 hover:bg-white/82 hover:border-[#02998D]/50 shadow-[0_6px_20px_rgba(1,30,37,0.05)]'
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
                  <span className="font-[Sora] text-[11px] sm:text-xs font-semibold tabular-nums text-[#02998D]">
                    {item.index} · {item.swellLabel}
                  </span>
                  <span
                    className={cn(
                      'hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10.5px] font-semibold',
                      isActive
                        ? 'bg-[#02998D]/12 text-[#02998D]'
                        : 'bg-[#F2F8F6] text-[#607471]'
                    )}
                  >
                    {item.conditionTag}
                  </span>
                </div>

                <p className="mt-2 sm:mt-2.5 font-[Sora] text-sm sm:text-base font-semibold text-[#011E25] group-hover:text-[#02998D] transition-colors leading-snug">
                  {item.name}
                </p>

                <p className="mt-1 text-[11px] sm:text-xs text-[#607471]">{item.periodLabel}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
