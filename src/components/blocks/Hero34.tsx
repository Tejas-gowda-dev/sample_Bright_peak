import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Gauge,
  Globe,
  Layers,
  Lock,
  Palette,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { BRAND, type NavTarget } from '../../data/siteData';
import { buildDirectWhatsAppHref, openExternalLinkSafely } from '../../utils/contact';
import { BrightPeakLogo } from '../BrightPeakLogo';
import { WhatsAppGlyph } from '../QuickWhatsAppQuiz';
import { GlassButton } from '../ui/GlassButton';
import { cn } from '../../lib/utils';

interface Hero34Props {
  onNavigate: (to: NavTarget, options?: { service?: string }) => void;
  reducedMotion: boolean;
}

type AssemblyPhase = 0 | 1 | 2 | 3;

interface AssemblyPhaseMeta {
  phase: AssemblyPhase;
  code: string;
  label: string;
  caption: string;
  oceanPhysics: {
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

const ASSEMBLY_PHASES: AssemblyPhaseMeta[] = [
  {
    phase: 0,
    code: '01',
    label: 'Structural Wireframe',
    caption: 'Conversion grid, layout architecture & mobile breakpoint skeleton.',
    oceanPhysics: {
      amplitude: 24,
      freqX: 0.12,
      freqZ: 0.15,
      speed: 0.85,
      chop: 0.18,
      pitch: 0.38,
      shimmer: 0.75,
      direction: 0.25,
    },
  },
  {
    phase: 1,
    code: '02',
    label: 'UI & Mobile Assembly',
    caption: 'Sora typography, brand trust visuals & mobile-first thumb navigation snap into place.',
    oceanPhysics: {
      amplitude: 32,
      freqX: 0.15,
      freqZ: 0.19,
      speed: 1.05,
      chop: 0.28,
      pitch: 0.42,
      shimmer: 0.95,
      direction: 0.35,
    },
  },
  {
    phase: 2,
    code: '03',
    label: 'SEO & Ads Connected',
    caption: 'Live Google Local SEO rankings, 99 PageSpeed & Meta/Google Ads telemetry link up.',
    oceanPhysics: {
      amplitude: 40,
      freqX: 0.2,
      freqZ: 0.23,
      speed: 1.32,
      chop: 0.44,
      pitch: 0.45,
      shimmer: 1.15,
      direction: -0.35,
    },
  },
  {
    phase: 3,
    code: '04',
    label: 'Live Hold Frame',
    caption: 'Settled production website capturing real-time WhatsApp & phone call inquiries.',
    oceanPhysics: {
      amplitude: 34,
      freqX: 0.14,
      freqZ: 0.18,
      speed: 1.08,
      chop: 0.25,
      pitch: 0.42,
      shimmer: 1.1,
      direction: 0.2,
    },
  },
];

const TRUST_STRIP_ITEMS = [
  {
    index: '01',
    title: 'End-to-End Execution',
    detail: 'Website, SEO, Google/Meta Ads & Hosting under one roof',
    icon: Layers,
  },
  {
    index: '02',
    title: 'Built for Speed & Mobile',
    detail: '95–99+ PageSpeed & thumb-friendly smartphone UX',
    icon: Smartphone,
  },
  {
    index: '03',
    title: '100% Ownership',
    detail: 'Your domain, website code & ad accounts belong to you',
    icon: ShieldCheck,
  },
  {
    index: '04',
    title: 'Direct Lead Focus',
    detail: 'One-tap WhatsApp & click-to-call conversion flows',
    icon: Zap,
  },
];

export function Hero34({ onNavigate, reducedMotion }: Hero34Props) {
  const [assemblyPhase, setAssemblyPhase] = useState<AssemblyPhase>(reducedMotion ? 3 : 0);
  const [autoPlaying, setAutoPlaying] = useState<boolean>(!reducedMotion);
  const [brandSystemOpen, setBrandSystemOpen] = useState<boolean>(false);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetPhysicsRef = useRef(ASSEMBLY_PHASES[3].oceanPhysics);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });

  // Auto-advance the 4-stage UI assembly sequence into its settled Hold Frame (Phase 3)
  useEffect(() => {
    if (reducedMotion || !autoPlaying) return;
    if (assemblyPhase >= 3) {
      setAutoPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setAssemblyPhase((prev) => (prev < 3 ? ((prev + 1) as AssemblyPhase) : 3));
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [assemblyPhase, autoPlaying, reducedMotion]);

  useEffect(() => {
    targetPhysicsRef.current = ASSEMBLY_PHASES[assemblyPhase].oceanPhysics;
  }, [assemblyPhase]);

  // Glittering 3D-projected particle wave backdrop on pure #FFFFFF ground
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
    let cols = 60;
    let rows = 30;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(320, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (width < 640) {
        cols = 36;
        rows = 22;
      } else if (width < 1024) {
        cols = 48;
        rows = 26;
      } else {
        cols = 64;
        rows = 32;
      }
    };

    resize();
    window.addEventListener('resize', resize);

    let time = 0;
    let lastTs = performance.now();

    const renderFrame = (ts: number) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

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
      const horizonY = height * 0.46;
      const camZ = 420;
      const gridWidth = width * 1.48;
      const gridDepth = 760;
      const ptr = pointerRef.current;

      for (let r = rows - 1; r >= 0; r--) {
        const vNorm = r / (rows - 1);
        const zWorld = 70 + vNorm * gridDepth;

        for (let c = 0; c < cols; c++) {
          const uNorm = c / (cols - 1) - 0.5;
          const xBase = uNorm * gridWidth;

          const phasePrimary =
            c * current.freqX + r * current.freqZ * current.direction - time * 1.6;
          const phaseSecondary =
            c * (current.freqX * 1.75) - r * (current.freqZ * 1.2) + time * 1.1;
          const phaseRipple = (c + r) * 0.34 - time * 2.2;

          let yWave =
            Math.sin(phasePrimary) * current.amplitude +
            Math.cos(phaseSecondary) * (current.amplitude * 0.48 * current.chop) +
            Math.sin(phaseRipple) * (current.amplitude * 0.22);

          if (ptr.active) {
            const dx = uNorm + 0.5 - ptr.x;
            const dy = 1 - vNorm - ptr.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 0.085) {
              const lift = (1 - distSq / 0.085) * 24;
              yWave += lift * Math.cos(Math.sqrt(distSq) * 18 - time * 4);
            }
          }

          const depth = zWorld + camZ * 0.15;
          const scale = fov / depth;
          const screenX = width * 0.5 + xBase * scale;
          const screenY =
            horizonY + (145 - yWave + zWorld * (current.pitch - 0.14)) * scale * 0.85;

          if (screenX < -20 || screenX > width + 20 || screenY < -20 || screenY > height + 20) {
            continue;
          }

          const crest = Math.max(
            0,
            Math.min(1, (yWave + current.amplitude * 1.35) / (current.amplitude * 2.7))
          );

          const glintSeed =
            Math.sin(c * 12.9898 + r * 78.233 + Math.floor(time * 7) * 0.7) * 43758.5453;
          const glintFrac = glintSeed - Math.floor(glintSeed);
          const isGlitter = crest > 0.64 && glintFrac > 0.94 - current.shimmer * 0.05;

          const distanceAlpha = (1 - vNorm * 0.78) * (0.22 + crest * 0.58);
          const radius = Math.max(0.85, (1.05 + crest * 1.85) * scale * 0.7);

          if (isGlitter) {
            const glintRadius = radius * 1.7;
            ctx.fillStyle = `rgba(56, 211, 196, ${Math.min(0.9, distanceAlpha * 1.15)})`;
            ctx.beginPath();
            ctx.arc(screenX, screenY, glintRadius, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.92, distanceAlpha * 1.1)})`;
            ctx.beginPath();
            ctx.arc(screenX, screenY, glintRadius * 0.55, 0, Math.PI * 2);
            ctx.fill();
          } else {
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

  const handleReplayAssembly = () => {
    setAssemblyPhase(0);
    setAutoPlaying(true);
  };

  const handleSelectPhase = (phase: AssemblyPhase) => {
    setAutoPlaying(false);
    setAssemblyPhase(phase);
  };

  const handleDirectWhatsApp = () => {
    const href = buildDirectWhatsAppHref(
      BRAND.whatsappNumber,
      'Hi BrightPeak, I would like a Free Website & Growth Audit for my business.'
    );
    openExternalLinkSafely(href);
  };

  const isUIAssembled = assemblyPhase >= 1;
  const isMetricsConnected = assemblyPhase >= 2;
  const isHoldFrame = assemblyPhase >= 3;
  const currentPhaseMeta = ASSEMBLY_PHASES[assemblyPhase];

  return (
    <section
      id="hero"
      aria-label="BrightPeak Hero"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        pointerRef.current = { x: nx, y: ny, active: true };
        if (!reducedMotion) {
          setTilt({
            rx: Number(((0.5 - ny) * 7.5).toFixed(2)),
            ry: Number(((nx - 0.5) * 9.5).toFixed(2)),
          });
        }
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
        setTilt({ rx: 0, ry: 0 });
      }}
      className="relative w-full pt-[96px] sm:pt-[118px] pb-14 sm:pb-20 bg-white text-[#011E25] overflow-hidden border-b border-[#DCE8E4]"
    >
      {/* Subtle 3D Particle Wave Field on Pure White Canvas */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-white via-white/85 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white via-white/85 to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-8">
        {/* Main Hero Split: Left Value Proposition & CTAs | Right 3D Glassmorphic Browser + Mobile Assembly Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-2 sm:pt-4">
          {/* Left Column: Editorial Headline, Subheadline, Primary Audit CTA & WhatsApp Quick Action */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#02998D] mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#02998D] shrink-0" aria-hidden="true" />
              <span>Web Development &amp; Digital Growth Agency</span>
              <span aria-hidden="true" className="text-[#B8CFC9]">
                ·
              </span>
              <span className="text-[#526865] font-medium">End-to-End Under One Roof</span>
            </div>

            <h1 className="font-[Sora] font-semibold tracking-[-0.032em] leading-[1.08] text-[#011E25] text-[clamp(2.15rem,4.1vw,3.65rem)]">
              Websites That Build Trust.{' '}
              <span className="text-[#02998D]">Digital Marketing That Brings Customers.</span>
            </h1>

            <p className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.68] text-[#354E52] max-w-xl">
              We design high-converting, mobile-first websites and run targeted Google SEO and
              Google/Meta ad campaigns—with 100% client ownership, ongoing domain &amp; hosting
              support, and direct WhatsApp &amp; call lead capture.
            </p>

            {/* Primary CTA ("Get a Free Website & Growth Audit") + WhatsApp Quick-Action Button */}
            <div className="mt-7 sm:mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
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
                <span>Get a Free Website &amp; Growth Audit</span>
                <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/glass:translate-x-0.5" />
              </GlassButton>

              <GlassButton
                tone="water"
                size="lg"
                onClick={handleDirectWhatsApp}
                className="w-full sm:w-auto"
              >
                <WhatsAppGlyph className="w-4 h-4 text-[#02998D] shrink-0" />
                <span>Chat on WhatsApp</span>
              </GlassButton>
            </div>

            {/* Quick Proof Micro-Line (Unboxed clean metadata with typographic separators) */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#526865]">
              <span className="font-semibold text-[#011E25] tabular-nums">1–2 Week Launch</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#011E25] tabular-nums">95+ Mobile PageSpeed</span>
              <span aria-hidden="true">·</span>
              <span>8 Industry Verticals</span>
              <span aria-hidden="true">·</span>
              <span>English &amp; Kannada Ready</span>
            </div>
          </div>

          {/* Right Column: Interactive 3D Glassmorphic Browser + Mobile Mockup Assembly Sequence */}
          <div className="lg:col-span-6">
            <div className="scroll-3d-wrap relative mx-auto max-w-[600px] lg:max-w-none">
              {/* 3D Tilt Stage */}
              <div
                className="relative transition-transform duration-200 ease-peak"
                style={{
                  transform: reducedMotion
                    ? 'none'
                    : `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
              >
                {/* SVG Animated Connector Beams linking the Browser UI to Live SEO/Ad Metrics */}
                <svg
                  viewBox="0 0 600 420"
                  fill="none"
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute inset-0 w-full h-full z-20 transition-opacity duration-500',
                    isMetricsConnected ? 'opacity-100' : 'opacity-0'
                  )}
                >
                  <path
                    d="M110 85 L185 130"
                    stroke="#02998D"
                    strokeWidth="1.75"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M490 78 L415 128"
                    stroke="#02998D"
                    strokeWidth="1.75"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M125 340 L205 295"
                    stroke="#02998D"
                    strokeWidth="1.75"
                    strokeDasharray="4 4"
                  />
                </svg>

                {/* Floating Metric Card 1 (Top-Left): PageSpeed & Core Web Vitals */}
                <div
                  className={cn(
                    'z-20 sm:absolute sm:-top-4 sm:-left-3 mb-3 sm:mb-0 rounded-2xl bg-white/88 backdrop-blur-xl border border-white/95 ring-1 ring-[#011E25]/[0.08] shadow-[0_14px_34px_rgba(1,30,37,0.12)] px-3.5 py-2.5 transition-all duration-500 ease-peak',
                    isMetricsConnected
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
                  )}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#02998D]/12 text-[#02998D] shrink-0">
                      <Gauge className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-medium text-[#526865]">
                        Mobile PageSpeed
                      </p>
                      <p className="font-mono text-xs sm:text-sm font-semibold text-[#011E25] tabular-nums">
                        99/100 · <span className="text-[#02998D]">0.8s LCP</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Metric Card 2 (Top-Right): Google Local SEO & Map Pack */}
                <div
                  className={cn(
                    'z-20 sm:absolute sm:-top-4 sm:-right-3 mb-3 sm:mb-0 rounded-2xl bg-white/88 backdrop-blur-xl border border-white/95 ring-1 ring-[#011E25]/[0.08] shadow-[0_14px_34px_rgba(1,30,37,0.12)] px-3.5 py-2.5 transition-all duration-500 delay-75 ease-peak',
                    isMetricsConnected
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
                  )}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#02998D]/12 text-[#02998D] shrink-0">
                      <Search className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-medium text-[#526865]">
                        Google Search &amp; Maps
                      </p>
                      <p className="font-mono text-xs sm:text-sm font-semibold text-[#011E25] tabular-nums">
                        #1 Local Pack · <span className="text-[#02998D]">+168% Clicks</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Primary 3D Glassmorphic Desktop Browser Mockup */}
                <div className="relative z-10 rounded-[24px] bg-white/84 backdrop-blur-2xl border border-white/95 ring-1 ring-[#011E25]/[0.1] shadow-[0_24px_60px_-15px_rgba(1,30,37,0.18)] overflow-hidden p-3 sm:p-4">
                  {/* Browser Chrome Bar */}
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#DCE8E4]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#011E25]/20" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#011E25]/20" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#02998D]" />
                    </div>

                    {/* SSL Verified Domain Bar */}
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2F8F6] border border-[#DCE8E4] text-[11px] font-mono text-[#011E25] tabular-nums">
                      <Lock className="w-3 h-3 text-[#02998D] shrink-0" />
                      <span className="truncate">https://yourbusiness.com</span>
                      <span className="text-[#02998D] font-semibold ml-1">SSL</span>
                    </div>

                    <div className="text-[11px] font-mono font-semibold text-[#02998D] tabular-nums">
                      Stage {currentPhaseMeta.code}/04
                    </div>
                  </div>

                  {/* Assembling Website Canvas Inside Browser */}
                  <div className="mt-3.5 rounded-2xl bg-gradient-to-br from-[#F7FBFA] via-white to-[#EEF7F4] border border-[#DCE8E4] p-4 sm:p-5 relative overflow-hidden min-h-[250px] sm:min-h-[270px]">
                    {/* Blueprint Coordinate Grid (Visible in Phase 0, subtle afterward) */}
                    <div
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute inset-0 transition-opacity duration-500',
                        assemblyPhase === 0 ? 'opacity-90' : 'opacity-25'
                      )}
                      style={{
                        backgroundImage:
                          'linear-gradient(to right, rgba(2,153,141,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(2,153,141,0.12) 1px, transparent 1px)',
                        backgroundSize: '24px 24px',
                      }}
                    />

                    {/* Mockup Top Header */}
                    <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-[#DCE8E4]/80">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-5 h-5 rounded-md bg-[#02998D] inline-flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                          ✓
                        </span>
                        <span className="font-[Sora] text-xs font-semibold text-[#011E25] truncate">
                          Your Business Website
                        </span>
                      </div>
                      <div className="hidden sm:flex items-center gap-3 text-[11px] font-medium text-[#526865]">
                        <span>Services</span>
                        <span>Industries</span>
                        <span>Reviews</span>
                      </div>
                      <span
                        className={cn(
                          'px-2.5 py-1 rounded-full text-[10.5px] font-semibold transition-all duration-500 shrink-0',
                          isUIAssembled
                            ? 'bg-[#02998D] text-white shadow-sm'
                            : 'border border-dashed border-[#02998D] text-[#02998D]'
                        )}
                      >
                        {isUIAssembled ? 'WhatsApp Enquire' : 'CTA_SLOT'}
                      </span>
                    </div>

                    {/* Mockup Hero Body & Assembling UI Cards */}
                    <div className="relative z-10 mt-4 grid grid-cols-12 gap-3.5 items-start">
                      <div className="col-span-12 sm:col-span-7 space-y-2.5">
                        <div
                          className={cn(
                            'text-[10.5px] font-mono uppercase tracking-wider transition-colors duration-300',
                            isUIAssembled ? 'text-[#02998D] font-semibold' : 'text-[#526865]'
                          )}
                        >
                          {isUIAssembled
                            ? 'VERIFIED TRUST · MOBILE-FIRST'
                            : '[WIREFRAME_HEADLINE_BLOCK]'}
                        </div>

                        <div
                          className={cn(
                            'font-[Sora] text-sm sm:text-base font-semibold leading-snug transition-all duration-500',
                            isUIAssembled
                              ? 'text-[#011E25] translate-y-0'
                              : 'text-[#011E25]/60 translate-y-1'
                          )}
                        >
                          {isUIAssembled
                            ? 'Turn Local Searches & Clicks Into Daily Customer Inquiries.'
                            : 'Wireframe Layout: Value Proposition + Trust Proof'}
                        </div>

                        {/* Simulated Conversion Metrics Bar inside Mockup */}
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <div
                            className={cn(
                              'rounded-xl p-2.5 border transition-all duration-500',
                              isUIAssembled
                                ? 'bg-white border-[#DCE8E4] shadow-2xs'
                                : 'bg-transparent border-dashed border-[#02998D]/50'
                            )}
                          >
                            <p className="text-[10px] text-[#526865]">Google &amp; Meta Ads</p>
                            <p className="font-mono text-xs font-semibold text-[#011E25] tabular-nums mt-0.5">
                              {isMetricsConnected ? '4.6x ROAS · Live' : ' Pixel Ready'}
                            </p>
                          </div>

                          <div
                            className={cn(
                              'rounded-xl p-2.5 border transition-all duration-500',
                              isUIAssembled
                                ? 'bg-white border-[#DCE8E4] shadow-2xs'
                                : 'bg-transparent border-dashed border-[#02998D]/50'
                            )}
                          >
                            <p className="text-[10px] text-[#526865]">Client Ownership</p>
                            <p className="font-mono text-xs font-semibold text-[#02998D] tabular-nums mt-0.5">
                              100% Domain &amp; Code
                            </p>
                          </div>
                        </div>

                        {/* Live Hold-Frame Status Bar */}
                        <div
                          className={cn(
                            'mt-2 rounded-xl px-3 py-2 border flex items-center justify-between gap-2 transition-all duration-500',
                            isHoldFrame
                              ? 'bg-[#011E25] text-white border-[#011E25]'
                              : 'bg-[#F2F8F6] text-[#526865] border-[#DCE8E4]'
                          )}
                        >
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#38D3C4] shrink-0" />
                            <span>
                              {isHoldFrame
                                ? 'Hold Frame Active · Lead Capture Ready'
                                : 'Assembling responsive layers...'}
                            </span>
                          </span>
                          <span className="font-mono text-[10.5px] text-[#38D3C4] tabular-nums">
                            99.98% Uptime
                          </span>
                        </div>
                      </div>

                      {/* Overlapping 3D Glassmorphic Mobile Phone Mockup */}
                      <div className="col-span-12 sm:col-span-5">
                        <div
                          className={cn(
                            'rounded-[20px] bg-[#011E25] text-white p-3 border-2 transition-all duration-500 shadow-[0_16px_34px_rgba(1,30,37,0.24)]',
                            isHoldFrame
                              ? 'border-[#02998D] translate-y-0 scale-100'
                              : isUIAssembled
                                ? 'border-[#38D3C4]/60 translate-y-1 scale-[0.98]'
                                : 'border-dashed border-[#02998D]/60 translate-y-2 scale-95 opacity-80'
                          )}
                        >
                          <div className="flex items-center justify-between text-[10px] text-[#B8CFC9] pb-2 border-b border-white/10">
                            <span className="font-mono">Mobile-First UX</span>
                            <span className="font-mono text-[#38D3C4] tabular-nums">5G · 0.8s</span>
                          </div>

                          <div className="mt-2.5 space-y-2">
                            <div className="rounded-xl bg-white/10 p-2.5 border border-white/15">
                              <p className="text-[10px] text-[#B8CFC9]">Instant Lead Routing</p>
                              <p className="font-[Sora] text-xs font-semibold text-white mt-0.5">
                                3-Tap WhatsApp Inquiry
                              </p>
                              <div className="mt-2 h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                                <div
                                  className="h-full bg-[#38D3C4] transition-all duration-500"
                                  style={{ width: `${(assemblyPhase + 1) * 25}%` }}
                                />
                              </div>
                            </div>

                            <div className="rounded-xl bg-[#02998D] px-2.5 py-2 flex items-center justify-between text-[11px] font-semibold text-white">
                              <span className="inline-flex items-center gap-1.5">
                                <WhatsAppGlyph className="w-3.5 h-3.5 shrink-0" />
                                <span>New Lead Received</span>
                              </span>
                              <span className="font-mono text-[10px] tabular-nums">14s ago</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Metric Card 3 (Bottom-Left): Paid Ads & Lead Velocity */}
                <div
                  className={cn(
                    'z-20 sm:absolute sm:-bottom-4 sm:left-4 mt-3 sm:mt-0 rounded-2xl bg-white/90 backdrop-blur-xl border border-white/95 ring-1 ring-[#011E25]/[0.08] shadow-[0_14px_34px_rgba(1,30,37,0.12)] px-3.5 py-2.5 transition-all duration-500 delay-150 ease-peak',
                    isMetricsConnected
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
                  )}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#02998D]/12 text-[#02998D] shrink-0">
                      <TrendingUp className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-medium text-[#526865]">
                        Google &amp; Meta Ads Lead Flow
                      </p>
                      <p className="font-mono text-xs sm:text-sm font-semibold text-[#011E25] tabular-nums">
                        -38% Cost/Lead · <span className="text-[#02998D]">Direct to WhatsApp</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive 4-Phase Assembly Sequence Controller Bar */}
              <div className="mt-7 rounded-2xl bg-[#F2F8F6]/90 backdrop-blur-md border border-[#DCE8E4] p-2.5 sm:p-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#DCE8E4]">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono font-semibold text-[#02998D] tabular-nums">
                      Assembly Sequence ({currentPhaseMeta.code}/04)
                    </span>
                    <span aria-hidden="true" className="text-[#B8CFC9]">
                      ·
                    </span>
                    <span className="text-[#526865] text-[11.5px]">{currentPhaseMeta.caption}</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleReplayAssembly}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#02998D] hover:text-[#011E25] transition-colors cursor-pointer shrink-0"
                  >
                    {autoPlaying ? (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span>Playing...</span>
                      </>
                    ) : (
                      <>
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Replay Assembly</span>
                      </>
                    )}
                  </button>
                </div>

                <div
                  role="tablist"
                  aria-label="Hero 3D UI assembly stages"
                  className="grid grid-cols-2 sm:grid-cols-4 gap-1.5"
                >
                  {ASSEMBLY_PHASES.map((item) => {
                    const active = assemblyPhase === item.phase;
                    const completed = assemblyPhase > item.phase;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleSelectPhase(item.phase)}
                        className={cn(
                          'rounded-xl px-2.5 py-2 text-left transition-all duration-150 cursor-pointer border',
                          active
                            ? 'bg-white border-[#02998D] text-[#011E25] shadow-2xs'
                            : completed
                              ? 'bg-white/60 border-[#DCE8E4] text-[#011E25] hover:border-[#02998D]/60'
                              : 'bg-transparent border-transparent text-[#526865] hover:bg-white/50'
                        )}
                      >
                        <span className="block font-mono text-[10.5px] font-semibold text-[#02998D] tabular-nums">
                          {item.code}.
                        </span>
                        <span className="block font-[Sora] text-xs font-semibold truncate mt-0.5">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Pillar Trust Strip (End-to-End Execution, Built for Speed & Mobile, 100% Ownership, Direct Lead Focus) */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-[#DCE8E4]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TRUST_STRIP_ITEMS.map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-white/85 backdrop-blur-md border border-[#DCE8E4] hover:border-[#02998D] p-4 sm:p-5 transition-colors duration-200 flex items-start gap-3.5"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F2F8F6] border border-[#DCE8E4] text-[#02998D] shrink-0">
                    <IconComp className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#02998D] tabular-nums">
                        {pillar.index}.
                      </span>
                      <h2 className="font-[Sora] text-sm font-semibold text-[#011E25]">
                        {pillar.title}
                      </h2>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#526865]">{pillar.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 1 Brand Identity & Visual Design System Interactive Spec Drawer */}
        <div className="mt-6 rounded-2xl bg-[#F2F8F6]/80 border border-[#DCE8E4] px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs text-[#011E25]">
              <Palette className="w-4 h-4 text-[#02998D] shrink-0" />
              <span className="font-[Sora] font-semibold">
                Step 01 · Brand Identity &amp; Design System Active:
              </span>
              <span className="text-[#526865]">
                Clean Executive Minimalist + Teal Liquid Glass · Ascending Peak Prism · Sora + Plus
                Jakarta Sans
              </span>
            </div>

            <button
              type="button"
              onClick={() => setBrandSystemOpen((prev) => !prev)}
              aria-expanded={brandSystemOpen}
              className="text-xs font-semibold text-[#02998D] hover:text-[#011E25] transition-colors cursor-pointer"
            >
              {brandSystemOpen ? 'Hide Brand Design System' : 'Inspect Brand Design System'}
            </button>
          </div>

          {brandSystemOpen && (
            <div className="mt-4 pt-4 border-t border-[#DCE8E4] grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {/* 1. Logo Mark Concept */}
              <div className="rounded-xl bg-white border border-[#DCE8E4] p-4">
                <p className="font-mono text-[11px] font-semibold text-[#02998D] mb-2">
                  01. LOGO MARK · ASCENDING PEAK PRISM
                </p>
                <div className="flex items-center justify-between gap-3 py-2 px-3 rounded-lg bg-[#F2F8F6] border border-[#DCE8E4]">
                  <BrightPeakLogo variant="dark" />
                  <span className="px-2.5 py-1.5 rounded-lg bg-[#011E25]">
                    <BrightPeakLogo variant="light" compact />
                  </span>
                </div>
                <p className="mt-2.5 text-[#526865] leading-relaxed">
                  Twin-facet geometric peak integrated with an upward growth arrow, morphing cleanly
                  into a compact emblem on mobile and scroll.
                </p>
              </div>

              {/* 2. Color Palette Swatches */}
              <div className="rounded-xl bg-white border border-[#DCE8E4] p-4">
                <p className="font-mono text-[11px] font-semibold text-[#02998D] mb-2">
                  02. 60-30-10 COLOR PALETTE
                </p>
                <div className="grid grid-cols-4 gap-2">
                  <div className="rounded-lg border border-[#DCE8E4] p-2 bg-white text-center">
                    <span className="block h-5 rounded bg-white border border-[#DCE8E4]" />
                    <span className="mt-1 block font-mono text-[10px]">#FFFFFF</span>
                  </div>
                  <div className="rounded-lg border border-[#DCE8E4] p-2 bg-[#F2F8F6] text-center">
                    <span className="block h-5 rounded bg-[#F2F8F6] border border-[#DCE8E4]" />
                    <span className="mt-1 block font-mono text-[10px]">#F2F8F6</span>
                  </div>
                  <div className="rounded-lg border border-[#DCE8E4] p-2 bg-white text-center">
                    <span className="block h-5 rounded bg-[#011E25]" />
                    <span className="mt-1 block font-mono text-[10px]">#011E25</span>
                  </div>
                  <div className="rounded-lg border border-[#DCE8E4] p-2 bg-white text-center">
                    <span className="block h-5 rounded bg-[#02998D]" />
                    <span className="mt-1 block font-mono text-[10px]">#02998D</span>
                  </div>
                </div>
                <p className="mt-2.5 text-[#526865] leading-relaxed">
                  60% crisp white/mist canvas, 30% petrol-slate ink &amp; hairline borders, 10%
                  high-intent teal liquid-glass action accents.
                </p>
              </div>

              {/* 3. Typography & 3D Glass Motif */}
              <div className="rounded-xl bg-white border border-[#DCE8E4] p-4">
                <p className="font-mono text-[11px] font-semibold text-[#02998D] mb-2">
                  03. TYPOGRAPHY &amp; 3D GLASS MOTIF
                </p>
                <div className="space-y-1.5">
                  <p className="font-[Sora] text-sm font-semibold text-[#011E25]">
                    Sora Display — Headlines &amp; Structure
                  </p>
                  <p className="text-xs text-[#526865]">
                    Plus Jakarta Sans — High-legibility body prose
                  </p>
                  <p className="font-mono text-xs text-[#02998D] tabular-nums">
                    JetBrains Mono — 99/100 · 4.6x ROAS Metrics
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
