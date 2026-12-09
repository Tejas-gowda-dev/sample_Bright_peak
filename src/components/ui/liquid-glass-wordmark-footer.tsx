"use client";
import {
  useEffect,
  useId,
  type RefObject,
  useState,
  useRef,
  type CSSProperties,
  type ReactNode,
  useLayoutEffect,
  Suspense,
  type FormEvent,
} from "react";
import * as THREE from "three";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";
import { FontLoader } from "three/addons/loaders/FontLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { gsap } from "gsap";
import { ArrowUpRight, ArrowRight, Check } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { helvetikerBoldTypeface } from "./helvetiker-typeface";

/**
 * Liquid Glass Wordmark Footer.
 * Supply groups, copy, branding and an optional onSubscribe callback.
 * Glass properties: blur 0..40, opacity .04..95, saturation .5..2,
 * tint hex, edge 0..1, distortion 0..60. motionIntensity and rippleStrength: 0..1.5.
 * Leave at least 32px surrounding space on desktop for elastic edges.
 */
const footerStyles = `
.lgwf{--g-ink:var(--color-foreground,#011E25);--g-muted:color-mix(in srgb,var(--g-ink) 74%,transparent);--g-solid:var(--color-card,#ffffff);--g-legibility:transparent;--glass-accent:var(--color-primary,#02998D);color:var(--g-ink);font:inherit;isolation:isolate}
.lgwf[data-theme=light]{color-scheme:light;--g-ink:#011E25;--g-muted:#354E52;--g-solid:#F2F8F6;--g-legibility:transparent}
.lgwf[data-theme=dark]{color-scheme:dark;--g-ink:#f4f6ec;--g-muted:#d8dfd2;--g-solid:#202921;--g-legibility:transparent}
.lgwf *,.lgwf *:before,.lgwf *:after{box-sizing:border-box}
.lgwf a{color:inherit;text-decoration:none}
.lgwf button,.lgwf input{font:inherit;color:inherit}
.lgwf button{cursor:pointer}
.lgwf button:disabled,.lgwf input:disabled{cursor:wait;opacity:.55}
.lgwf svg{width:20px;height:20px;stroke-width:1.65;flex-shrink:0}
.lgwf :focus-visible{outline:2px solid var(--glass-accent);outline-offset:4px}
.lgwf ::selection{background:var(--glass-accent);color:var(--g-solid)}
.lgwf input{caret-color:var(--glass-accent)}
.g-material{position:relative;background:linear-gradient(var(--glass-support,transparent),var(--glass-support,transparent)),linear-gradient(145deg,rgb(255 255 255 / .22),transparent 36%,rgb(255 255 255 / .05) 67%,rgb(255 255 255 / .14)),color-mix(in srgb,var(--glass-tint) calc(var(--glass-opacity) * 100%),transparent);-webkit-backdrop-filter:blur(var(--glass-blur)) saturate(var(--glass-saturation));backdrop-filter:blur(var(--glass-blur)) saturate(var(--glass-saturation)) var(--glass-refraction,blur(0px));box-shadow:inset 0 1px 1px rgb(255 255 255 / calc(var(--glass-edge) * .88)),inset 1px 0 2px rgb(255 255 255 / calc(var(--glass-edge) * .35)),inset -1px -1px 2px rgb(255 255 255 / calc(var(--glass-edge) * .6)),inset 0 -5px 10px rgba(1,30,37,0.06),0 18px 40px -18px rgba(1,30,37,0.22)}
.g-footer-bottom{position:relative;z-index:2}
.g-visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.g-footer{position:relative;border-radius:28px}
.lgwf[data-theme=light] .g-footer{--g-ink:#011E25;--g-muted:#354E52}
.g-footer-frame{position:relative;container:glass-footer / inline-size}
.g-footer-liquid{overflow:visible}
.g-footer-surface{position:absolute;inset:-32px;pointer-events:none;box-shadow:none;border-radius:0}
.g-footer-pointer-lens{position:absolute;inset:0 auto auto 0;width:32px;height:32px;border-radius:50%;pointer-events:none;opacity:0;z-index:4;--glass-opacity:.02;--glass-blur:1px;--glass-saturation:1.15;--glass-support:transparent;--glass-edge:.9;--glass-distortion:18;background:radial-gradient(ellipse at 28% 20%,rgb(255 255 255 / .34),transparent 35%),radial-gradient(ellipse at 72% 85%,rgb(255 255 255 / .12),transparent 40%);border:1px solid rgb(255 255 255 / .72);box-shadow:inset 0 1px 1px #ffffffc4,inset 0 -1px 1px rgba(1,30,37,0.16),0 3px 8px rgba(1,30,37,0.14)}
.g-footer-rim{position:absolute;width:calc(100% + 64px)!important;height:calc(100% + 64px)!important;inset:-32px;pointer-events:none;z-index:3}
.g-footer-rim>path{fill:none;stroke:rgb(255 255 255 / calc(var(--glass-edge) * .92));stroke-width:1.3px}
.g-footer-ripple circle{fill:none;stroke-width:1.4px}
.g-footer-ripple-highlight{stroke:#ffffffcf}
.g-footer-ripple-shadow{stroke:rgba(1,30,37,0.22)}
.g-footer-content{display:grid;grid-template-columns:minmax(250px,.88fr) minmax(0,1.52fr);gap:36px;padding:34px 32px 8px;position:relative;z-index:2;align-items:start}
.g-footer-intro{min-width:0}
.g-footer-brand{display:inline-flex;align-items:center;gap:10px;font-size:14px;font-weight:700;letter-spacing:-0.015em;color:var(--g-ink)}
.g-footer-brand:hover{color:var(--glass-accent)}
.g-footer-brand-icon{display:grid;place-items:center;width:30px;height:30px;flex-shrink:0}
.g-footer-brand-icon img,.g-footer-brand-icon svg{width:28px;height:28px;object-fit:contain}
.g-footer-intro h2{font-family:var(--font-display,"Sora",sans-serif);font-size:clamp(22px,2.5vw,30px);font-weight:650;line-height:1.18;letter-spacing:-.03em;max-width:14em;text-wrap:balance;margin:16px 0 10px;color:var(--g-ink)}
.g-footer-intro>p{font-size:13.5px;line-height:1.62;color:var(--g-muted);margin:0;max-width:30em}
.g-footer-form{margin-top:16px;width:100%;max-width:380px}
.g-footer-input{display:flex;align-items:center;border-radius:999px;background:color-mix(in srgb,var(--g-solid) 66%,transparent);border:1px solid rgba(255,255,255,0.72);box-shadow:inset 0 1px 3px rgba(1,30,37,0.08),inset 0 -1px 1px #fff9;padding:4px}
.g-footer-input input{min-width:0;flex:1;background:none;border:0;padding:0 12px 0 14px;font-size:13px;height:38px;color:var(--g-ink);outline-offset:-2px}
.g-footer-input input::placeholder{color:var(--g-muted);opacity:.85}
.lgwf .g-footer-input button{background:var(--glass-accent);color:#ffffff;border:0;width:44px;height:36px;display:grid;place-items:center;border-radius:999px;flex-shrink:0;transition:opacity .18s ease,transform .18s ease}
.g-footer-input button:hover{opacity:.88;transform:translateX(1px)}
.g-footer-input button svg{width:16px;height:16px}
.g-footer-form>small{font-size:11.5px;line-height:1.5;display:block;color:var(--g-muted);margin-top:8px}
.g-footer-status{min-height:18px;font-size:12px;font-weight:500;margin:6px 0 0;color:var(--glass-accent)}
.g-footer-status:empty{display:none}
.g-footer-links{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;padding:24px 26px;border-radius:22px;margin-top:2px;--glass-opacity:.42;border:1px solid rgba(255,255,255,0.75)}
.g-footer-links nav{min-width:0}
.g-footer-links h3{font-family:var(--font-display,"Sora",sans-serif);font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--glass-accent);margin:0 0 12px}
.g-footer-links a{font-size:13px;line-height:1.4;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 0;color:var(--g-ink);transition:color .16s ease}
.g-footer-links a:hover{color:var(--glass-accent);text-decoration:underline;text-underline-offset:4px}
.g-footer-links a svg{width:13px;height:13px;opacity:0;transition:opacity .18s ease,transform .18s ease;color:var(--glass-accent)}
.g-footer-links a:hover svg{opacity:1;transform:translate(1px,-1px)}
.g-wordmark-canvas{height:clamp(132px,20vw,260px);width:100%;position:relative;cursor:default;filter:drop-shadow(0 12px 10px rgba(1,30,37,0.16))}
.g-wordmark-canvas canvas{display:block;max-width:100%}
.g-wordmark-fallback{display:flex;width:100%;height:100%;align-items:center;justify-content:center;font-family:var(--font-display,"Sora",sans-serif);font-size:clamp(46px,13vw,180px);font-weight:800;letter-spacing:-.04em;color:color-mix(in srgb,var(--g-ink) 30%,transparent);text-shadow:0 2px 0 #fff9,0 8px 10px rgba(1,30,37,0.12)}
.g-footer-bottom{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;padding:16px 32px 6px;font-size:12px;color:var(--g-ink);gap:10px 16px}
.g-footer-bottom-pill{display:inline-flex;flex-wrap:wrap;align-items:center;gap:10px 14px;background:color-mix(in srgb,var(--g-solid) 62%,transparent);border:1px solid rgba(255,255,255,0.7);border-radius:999px;padding:6px 14px}
.g-footer-dot{width:6px;height:6px;border-radius:50%;background:var(--glass-accent);flex-shrink:0}
@container glass-footer (max-width:760px){
  .g-footer{border-radius:24px}
  .g-footer-content{grid-template-columns:1fr;gap:22px;padding:24px 20px 6px}
  .g-footer-intro h2{font-size:24px;margin-top:14px}
  .g-footer-links{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 16px;padding:18px 16px}
  .g-footer-links a{min-height:38px;padding:6px 0}
  .g-wordmark-canvas{height:140px;margin-top:8px}
  .g-footer-bottom{padding:14px 20px 4px;font-size:12px}
}
@container glass-footer (max-width:460px){
  .g-footer-content{padding:20px 16px 4px;gap:18px}
  .g-footer-links{grid-template-columns:1fr;gap:16px;padding:16px 14px}
  .g-footer-links nav+nav{padding-top:12px;border-top:1px solid rgba(1,30,37,0.08)}
  .g-footer-bottom{padding:12px 16px 4px;justify-content:flex-start}
  .g-footer-bottom-pill{border-radius:16px;padding:8px 12px}
  .g-wordmark-canvas{height:112px}
}
@media (pointer:coarse){
  .g-footer-pointer-lens{display:none!important}
}
@media (prefers-reduced-motion:reduce){
  .lgwf *,.lgwf *:before,.lgwf *:after{transition-duration:0s!important;animation-duration:0s!important;scroll-behavior:auto!important}
}
@media (prefers-reduced-transparency:reduce){
  .lgwf .g-material{background:var(--g-solid);backdrop-filter:none;-webkit-backdrop-filter:none}
}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){
  .lgwf .g-material{background:var(--g-solid)}
}
`;

function useGlassOptics(scope: RefObject<HTMLDivElement | null>) {
  const key = useId().replace(/[^a-zA-Z0-9]/g, "");
  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    const supportsSVGBackdrop =
      /Chrome|Chromium|Edg/.test(navigator.userAgent) && !/CriOS/.test(navigator.userAgent);
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", "0");
    svg.setAttribute("height", "0");
    svg.setAttribute("aria-hidden", "true");
    svg.style.position = "absolute";
    svg.style.pointerEvents = "none";
    const defs = document.createElementNS(ns, "defs");
    svg.append(defs);
    root.append(svg);
    const surfaces = Array.from(
      root.querySelectorAll<HTMLElement>('.g-material:not([data-glass-optics="elastic"])')
    );

    const sizes = new Map<HTMLElement, string>();
    const timers = new Map<HTMLElement, ReturnType<typeof setTimeout>>();

    const build = (el: HTMLElement) => {
      if (!supportsSVGBackdrop) return;
      const w = Math.round(el.offsetWidth);
      const h = Math.round(el.offsetHeight);
      if (!w || !h) return;
      const style = getComputedStyle(el);
      const strength = parseFloat(style.getPropertyValue("--glass-distortion")) || 0;
      const index = surfaces.indexOf(el);
      const id = `glass-optics-${key}-${index}`;
      const signature = [w, h, strength].join(":");
      if (sizes.get(el) === signature) return;
      sizes.set(el, signature);
      defs.querySelector(`[id="${id}"]`)?.remove();
      const radius = Math.min(parseFloat(style.borderTopLeftRadius) || 22, w / 2, h / 2);
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.ceil(w * 0.5));
      canvas.height = Math.max(1, Math.ceil(h * 0.5));
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const pixels = ctx.createImageData(canvas.width, canvas.height);
      const data = pixels.data;
      const rect = (x: number, y: number, hw: number, hh: number, r: number) => {
        const qx = Math.abs(x) - hw + r;
        const qy = Math.abs(y) - hh + r;
        return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
      };
      const distance = (x: number, y: number) => rect(x - w / 2, y - h / 2, w / 2, h / 2, radius);
      const bevel = Math.min(18, h * 0.25);
      for (let py = 0; py < canvas.height; py++) {
        for (let px = 0; px < canvas.width; px++) {
          const x = ((px + 0.5) * w) / canvas.width;
          const y = ((py + 0.5) * h) / canvas.height;
          const d = distance(x, y);
          const bend = d < 0 ? Math.sin(Math.min(1, -d / bevel) * Math.PI) : 0;
          const nx = (distance(x + 1, y) - distance(x - 1, y)) * 0.5;
          const ny = (distance(x, y + 1) - distance(x, y - 1)) * 0.5;
          const len = Math.hypot(nx, ny) || 1;
          const i = (py * canvas.width + px) * 4;
          data[i] = 128 + (nx / len) * bend * 110;
          data[i + 1] = 128 + (ny / len) * bend * 110;
          data[i + 2] = 128;
          data[i + 3] = 255;
        }
      }
      ctx.putImageData(pixels, 0, 0);
      const filter = document.createElementNS(ns, "filter");
      Object.entries({
        id,
        x: "0",
        y: "0",
        width: "100%",
        height: "100%",
        "color-interpolation-filters": "sRGB",
      }).forEach(([k, v]) => filter.setAttribute(k, v));
      const map = document.createElementNS(ns, "feImage");
      Object.entries({
        href: canvas.toDataURL(),
        width: "100%",
        height: "100%",
        preserveAspectRatio: "none",
        result: "lens",
      }).forEach(([k, v]) => map.setAttribute(k, v));
      const displacement = document.createElementNS(ns, "feDisplacementMap");
      Object.entries({
        in: "SourceGraphic",
        in2: "lens",
        scale: String(strength),
        xChannelSelector: "R",
        yChannelSelector: "G",
      }).forEach(([k, v]) => displacement.setAttribute(k, v));
      filter.append(map, displacement);
      defs.append(filter);
      el.style.setProperty("--glass-refraction", `url(#${id})`);
      el.dataset.refraction = "rim";
    };

    const queue = (el: HTMLElement, delay = 80) => {
      clearTimeout(timers.get(el));
      timers.set(el, setTimeout(() => build(el), delay));
    };

    const resize = new ResizeObserver((entries) =>
      entries.forEach((entry) => {
        queue(entry.target as HTMLElement);
      })
    );
    surfaces.forEach((el) => {
      build(el);
      resize.observe(el);
    });

    const changes = new MutationObserver(() => {
      surfaces.forEach((el) => queue(el, 0));
    });
    changes.observe(root, { attributes: true, attributeFilter: ["style", "data-theme"] });

    return () => {
      resize.disconnect();
      changes.disconnect();
      timers.forEach(clearTimeout);
      svg.remove();
      surfaces.forEach((el) => {
        el.style.removeProperty("--glass-refraction");
        delete el.dataset.refraction;
      });
    };
  }, [scope, key]);
}

type GlassSettings = {
  blur: number;
  opacity: number;
  saturation: number;
  tint: string;
  edge: number;
  distortion: number;
};

const defaultGlass: GlassSettings = {
  blur: 14,
  opacity: 0.42,
  saturation: 1.35,
  tint: "#F2F8F6",
  edge: 0.85,
  distortion: 28,
};

type GlassProps = {
  glass?: Partial<GlassSettings>;
  theme?: "light" | "dark";
  accent?: string;
  motion?: boolean;
  className?: string;
  style?: CSSProperties;
};

const finiteRange = (value: number | undefined, fallback: number, min: number, max: number) =>
  typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;

function glassStyle(glass: Partial<GlassSettings> = {}, accent?: string): CSSProperties {
  const tint =
    glass.tint === undefined
      ? defaultGlass.tint
      : /^#[0-9a-f]{6}$/i.test(glass.tint)
      ? glass.tint
      : defaultGlass.tint;
  const accentLight =
    accent &&
    /^#[0-9a-f]{6}$/i.test(accent) &&
    parseInt(accent.slice(1, 3), 16) * 0.299 +
      parseInt(accent.slice(3, 5), 16) * 0.587 +
      parseInt(accent.slice(5, 7), 16) * 0.114 >
      170;
  return {
    "--glass-blur": `${finiteRange(glass.blur, defaultGlass.blur, 0, 40)}px`,
    "--glass-opacity": finiteRange(glass.opacity, defaultGlass.opacity, 0.04, 0.95),
    "--glass-saturation": finiteRange(glass.saturation, defaultGlass.saturation, 0.5, 2),
    "--glass-tint": tint,
    "--glass-edge": finiteRange(glass.edge, defaultGlass.edge, 0, 1),
    "--glass-distortion": finiteRange(glass.distortion, defaultGlass.distortion, 0, 60),
    ...(accent
      ? { "--glass-accent": accent, "--g-accent-ink": accentLight ? "#011E25" : "#ffffff" }
      : {}),
  } as CSSProperties;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}

function GlassScope({
  children,
  glass,
  theme,
  accent,
  className = "",
  style,
  motion = true,
}: GlassProps & { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGlassOptics(root);
  return (
    <div
      ref={root}
      className={`lgwf ${className}`}
      data-theme={theme}
      data-motion={motion ? "on" : "off"}
      style={{ ...glassStyle(glass, accent), ...style }}
    >
      <style>{footerStyles}</style>
      {children}
    </div>
  );
}

const PADDING = 32;
type Edge = { value: number; velocity: number; target: number; center: number };
type Point = { x: number; y: number };
type Ripple = Point & { age: number; reach: number };
const RIPPLE_DURATION = 1.25;
const CONTROL_SELECTOR = "a,button,input,textarea,select,[contenteditable]";
const smoothstep = (x: number) => {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
};

function GlassFooterMotion({
  footerRef,
  clipId,
  reduced,
  intensity,
  rippleStrength,
  cursorSize = 32,
  showCursor = true,
}: {
  footerRef: RefObject<HTMLElement | null>;
  clipId: string;
  reduced: boolean;
  intensity: number;
  rippleStrength: number;
  cursorSize?: number;
  showCursor?: boolean;
}) {
  const diameter = Number.isFinite(cursorSize) ? Math.max(18, Math.min(cursorSize, 56)) : 32;
  const svg = useRef<SVGSVGElement>(null);
  const clip = useRef<SVGPathElement>(null);
  const rim = useRef<SVGPathElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const rippleLayer = useRef<SVGGElement>(null);

  useLayoutEffect(() => {
    const footer = footerRef.current;
    const surface = svg.current;
    const outline = rim.current;
    const clipping = clip.current;
    const lens = cursor.current;
    if (!footer || !surface || !outline || !clipping || !lens) return;

    const amount = Number.isFinite(intensity) ? Math.max(0, Math.min(intensity, 1.5)) : 0;
    const strength = Number.isFinite(rippleStrength)
      ? Math.max(0, Math.min(rippleStrength, 1.5))
      : 0;
    const enabled = !reduced && amount > 0;
    const rippleNodes = Array.from(
      rippleLayer.current?.querySelectorAll<SVGGElement>(".g-footer-ripple") ?? []
    );
    const rippleCircles = rippleNodes.map((node) => Array.from(node.querySelectorAll("circle")));
    const waves: (Ripple | null)[] = rippleNodes.map(() => null);
    let nextWave = 0;
    const edges: Edge[] = Array.from({ length: 4 }, () => ({
      value: 0,
      velocity: 0,
      target: 0,
      center: 0,
    }));
    const pointer = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      visible: 0,
      targetVisible: 0,
      initialized: false,
    };
    let width = 1;
    let height = 1;
    let radius = 28;
    let raf = 0;
    let last = 0;
    let inView = true;
    let contact: number | null = null;
    let hasPointer = false;
    let disposed = false;

    const round = (n: number) => Number(n.toFixed(3));
    const p = (point: Point) => round(point.x + PADDING) + " " + round(point.y + PADDING);

    function bend(at: number, length: number, edge: Edge) {
      const taper = smoothstep((at - radius) / 26) * smoothstep((length - radius - at) / 26);
      return edge.value * Math.exp(-((at - edge.center) ** 2) / (2 * 55 * 55)) * taper;
    }

    function draw() {
      let d = "M" + p({ x: radius, y: 0 });
      function curve(point: (t: number) => Point, length: number) {
        const count = Math.max(12, Math.min(90, Math.ceil(length / 12)));
        const step = 1 / count;
        const tangent = (t: number) => {
          const a = point(t - 0.001);
          const b = point(t + 0.001);
          return { x: (b.x - a.x) / 0.002, y: (b.y - a.y) / 0.002 };
        };
        for (let i = 0; i < count; i++) {
          const t = i * step;
          const a = point(t);
          const b = point(t + step);
          const ta = tangent(t);
          const tb = tangent(t + step);
          d +=
            " C" +
            p({ x: a.x + (ta.x * step) / 3, y: a.y + (ta.y * step) / 3 }) +
            " " +
            p({ x: b.x - (tb.x * step) / 3, y: b.y - (tb.y * step) / 3 }) +
            " " +
            p(b);
        }
      }
      curve(
        (t) => {
          const x = radius + t * (width - 2 * radius);
          return { x, y: -bend(x, width, edges[0]) };
        },
        width - 2 * radius
      );
      d += " Q" + p({ x: width, y: 0 }) + " " + p({ x: width, y: radius });
      curve(
        (t) => {
          const y = radius + t * (height - 2 * radius);
          return { x: width + bend(y, height, edges[1]), y };
        },
        height - 2 * radius
      );
      d += " Q" + p({ x: width, y: height }) + " " + p({ x: width - radius, y: height });
      curve(
        (t) => {
          const x = width - radius - t * (width - 2 * radius);
          return { x, y: height + bend(x, width, edges[2]) };
        },
        width - 2 * radius
      );
      d += " Q" + p({ x: 0, y: height }) + " " + p({ x: 0, y: height - radius });
      curve(
        (t) => {
          const y = height - radius - t * (height - 2 * radius);
          return { x: -bend(y, height, edges[3]), y };
        },
        height - 2 * radius
      );
      d += " Q" + p({ x: 0, y: 0 }) + " " + p({ x: radius, y: 0 }) + " Z";
      outline!.setAttribute("d", d);
      clipping!.setAttribute("d", d);
    }

    function targets() {
      const locations = [
        { at: pointer.x, out: -pointer.y, length: width },
        { at: pointer.y, out: pointer.x - width, length: height },
        { at: pointer.x, out: pointer.y - height, length: width },
        { at: pointer.y, out: -pointer.x, length: height },
      ];
      locations.forEach(({ at, out, length }, i) => {
        const edge = edges[i];
        if (hasPointer && at > radius && at < length - radius && Math.abs(out) < 75) {
          edge.center = at;
          const proximity = smoothstep(1 - Math.abs(out) / 75);
          edge.target = Math.max(-12, Math.min(22, 12 + out * 0.8)) * proximity * amount;
        } else {
          edge.target = 0;
        }
      });
    }

    function clearRipples() {
      waves.fill(null);
      rippleNodes.forEach((node) => {
        node.style.opacity = "0";
      });
    }

    function ripple(event: PointerEvent) {
      if (!enabled || strength === 0 || !inView || document.hidden || event.button !== 0 || !event.isPrimary)
        return;
      if (event.target instanceof Element && event.target.closest(CONTROL_SELECTOR)) return;
      const point = locate(event);
      if (point.x < 0 || point.x > width || point.y < 0 || point.y > height || !waves.length) return;
      const slot = nextWave++ % waves.length;
      waves[slot] = { ...point, age: 0, reach: Math.max(100, Math.min(270, width * 0.3)) };
      rippleNodes[slot].setAttribute("transform", `translate(${point.x + PADDING} ${point.y + PADDING})`);
      rippleNodes[slot].style.opacity = "0";
      wake();
    }

    function drawRipples(dt: number) {
      waves.forEach((wave, i) => {
        if (!wave) return;
        wave.age += dt;
        const progress = Math.min(1, wave.age / RIPPLE_DURATION);
        const r = 18 + wave.reach * (1 - (1 - progress) ** 2);
        const fadeIn = smoothstep(wave.age / 0.09);
        rippleNodes[i].style.opacity = String(Math.min(1, strength * 0.8 * fadeIn * (1 - progress) ** 1.4));
        rippleCircles[i].forEach((circle) => circle.setAttribute("r", String(round(r))));
        if (progress === 1) {
          waves[i] = null;
          rippleNodes[i].style.opacity = "0";
        }
      });
    }

    function tick(now: number) {
      raf = 0;
      if (disposed || !enabled || !inView || document.hidden) {
        last = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - (last || now - 16.67)) / 1000));
      last = now;
      const follow = 1 - Math.exp(-18 * dt);
      const fade = 1 - Math.exp(-16 * dt);
      pointer.x += (pointer.targetX - pointer.x) * follow;
      pointer.y += (pointer.targetY - pointer.y) * follow;
      pointer.visible += (pointer.targetVisible - pointer.visible) * fade;
      targets();
      const steps = Math.ceil(dt / (1 / 120));
      const h = dt / steps;
      for (let step = 0; step < steps; step++) {
        for (const edge of edges) {
          edge.velocity += (-260 * (edge.value - edge.target) - 18 * edge.velocity) * h;
          edge.value += edge.velocity * h;
          if (Math.abs(edge.value) > 29) {
            edge.value = Math.sign(edge.value) * 29;
            edge.velocity = 0;
          }
        }
      }
      draw();
      drawRipples(dt);
      lens!.style.transform =
        "translate3d(" + round(pointer.x - diameter / 2) + "px," + round(pointer.y - diameter / 2) + "px,0)";
      lens!.style.opacity = String(round(pointer.visible));
      const unsettled =
        edges.some((e) => Math.abs(e.value - e.target) > 0.015 || Math.abs(e.velocity) > 0.05) ||
        Math.abs(pointer.x - pointer.targetX) + Math.abs(pointer.y - pointer.targetY) > 0.1 ||
        Math.abs(pointer.visible - pointer.targetVisible) > 0.002 ||
        waves.some(Boolean);
      if (unsettled) wake();
      else {
        edges.forEach((e) => {
          e.value = e.target;
          e.velocity = 0;
        });
        draw();
        pointer.visible = pointer.targetVisible;
        lens!.style.opacity = String(pointer.visible);
        footer!.dataset.meniscusState = "idle";
        last = 0;
      }
    }

    function wake() {
      if (enabled && inView && !document.hidden && !disposed && !raf) {
        footer!.dataset.meniscusState = "active";
        raf = requestAnimationFrame(tick);
      }
    }

    function reset(immediate = false) {
      hasPointer = false;
      contact = null;
      pointer.targetVisible = 0;
      edges.forEach((e) => {
        e.target = 0;
      });
      if (immediate) {
        cancelAnimationFrame(raf);
        raf = 0;
        last = 0;
        pointer.visible = 0;
        pointer.initialized = false;
        clearRipples();
        edges.forEach((e) => {
          e.value = 0;
          e.velocity = 0;
        });
        lens!.style.opacity = "0";
        draw();
        footer!.dataset.meniscusState = enabled ? "idle" : "reduced";
      } else {
        wake();
      }
    }

    function locate(event: PointerEvent) {
      const bounds = footer!.getBoundingClientRect();
      return {
        x: ((event.clientX - bounds.left) * width) / bounds.width,
        y: ((event.clientY - bounds.top) * height) / bounds.height,
      };
    }

    function update(event: PointerEvent) {
      if (!enabled || !inView || document.hidden) return;
      const point = locate(event);
      const near = point.x > -75 && point.x < width + 75 && point.y > -75 && point.y < height + 75;
      if (!near) {
        if (hasPointer) reset();
        return;
      }
      const control = event.target instanceof Element && !!event.target.closest(CONTROL_SELECTOR);
      if (!pointer.initialized) {
        pointer.x = point.x;
        pointer.y = point.y;
        pointer.initialized = true;
      }
      pointer.targetX = point.x;
      pointer.targetY = point.y;
      pointer.targetVisible = showCursor ? (control ? 0.18 : 1) : 0;
      hasPointer = true;
      wake();
    }

    function move(event: PointerEvent) {
      if (event.pointerType === "touch" && event.pointerId !== contact) return;
      update(event);
    }

    function down(event: PointerEvent) {
      ripple(event);
      if (event.pointerType !== "touch") {
        update(event);
        return;
      }
      if (event.target instanceof Element && event.target.closest(CONTROL_SELECTOR)) return;
      const point = locate(event);
      if (point.x < -24 || point.x > width + 24 || point.y < -24 || point.y > height + 24) return;
      contact = event.pointerId;
      update(event);
    }

    function release(event: PointerEvent) {
      if (event.type === "pointercancel") {
        reset(true);
        return;
      }
      if (event.pointerId === contact) reset();
    }

    function leave(event: PointerEvent) {
      if (!event.relatedTarget) reset();
    }
    function scroll() {
      if (hasPointer || waves.some(Boolean)) reset(true);
    }
    function visibility() {
      if (document.hidden) reset(true);
    }
    function blur() {
      reset(true);
    }

    function resize() {
      width = Math.max(1, footer!.offsetWidth);
      height = Math.max(1, footer!.offsetHeight);
      radius = Math.min(parseFloat(getComputedStyle(footer!).borderTopLeftRadius) || 28, width / 2, height / 2);
      surface!.setAttribute("viewBox", "0 0 " + (width + PADDING * 2) + " " + (height + PADDING * 2));
      reset(true);
    }

    const size = new ResizeObserver(resize);
    size.observe(footer);
    resize();

    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) reset(true);
    });
    intersection.observe(footer);

    if (enabled) {
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerdown", down, { passive: true });
      window.addEventListener("pointerup", release, { passive: true });
      window.addEventListener("pointercancel", release, { passive: true });
      document.addEventListener("pointerout", leave, { passive: true });
      window.addEventListener("scroll", scroll, { passive: true, capture: true });
      window.addEventListener("blur", blur);
      document.addEventListener("visibilitychange", visibility);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      size.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      document.removeEventListener("pointerout", leave);
      window.removeEventListener("scroll", scroll, true);
      window.removeEventListener("blur", blur);
      document.removeEventListener("visibilitychange", visibility);
      lens.style.opacity = "0";
      delete footer.dataset.meniscusState;
      clearRipples();
    };
  }, [footerRef, reduced, intensity, rippleStrength, diameter, showCursor]);

  return (
    <>
      <svg
        ref={svg}
        className="g-footer-rim g-footer-liquid"
        viewBox="0 0 1064 664"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            <path ref={clip} />
          </clipPath>
        </defs>
        <g ref={rippleLayer} clipPath={`url(#${clipId})`}>
          {[0, 1, 2].map((index) => (
            <g key={index} className="g-footer-ripple" opacity="0">
              <circle className="g-footer-ripple-shadow" cy="1.5" r="0" vectorEffect="non-scaling-stroke" />
              <circle className="g-footer-ripple-highlight" r="0" vectorEffect="non-scaling-stroke" />
            </g>
          ))}
        </g>
        <path ref={rim} className="g-footer-wave" vectorEffect="non-scaling-stroke" />
      </svg>
      <div
        ref={cursor}
        className="g-footer-pointer-lens g-material"
        style={{ width: diameter, height: diameter }}
        aria-hidden="true"
      />
    </>
  );
}

const font = new FontLoader().parse(helvetikerBoldTypeface);

function detectSoftwareWebGL(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2") || probe.getContext("webgl");
    if (!gl) return false;
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : "";
    return /SwiftShader|llvmpipe|Software/i.test(renderer);
  } catch {
    return false;
  }
}

function FooterGlassWordmark({
  text,
  reduced,
  depth = 0.3,
  intensity = 1,
  opacity = 0.18,
  edge = 0.65,
  dark = false,
  refractionImage,
  refractionTargetRef,
  refractionOverlay,
  tint = "#F2F8F6",
  blur = 10,
}: {
  text: string;
  reduced: boolean;
  depth?: number;
  intensity?: number;
  opacity?: number;
  edge?: number;
  dark?: boolean;
  refractionImage?: string;
  refractionTargetRef?: RefObject<HTMLElement | null>;
  refractionOverlay?: string;
  tint?: string;
  blur?: number;
}) {
  const host = useRef<HTMLDivElement>(null);
  const refresh = useRef<() => void>(() => {});
  const optics = useRef({ opacity, edge, tint, blur, refractionOverlay });
  optics.current = { opacity, edge, tint, blur, refractionOverlay };
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: "low-power",
      });
    } catch {
      setAvailable(false);
      return;
    }

    setAvailable(true);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0, 0);
    renderer.toneMapping = THREE.NoToneMapping;
    element.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(dark ? "#354E52" : "#DCE8E4");
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);

    const material = new THREE.MeshPhysicalMaterial({
      color: isSoftwareGl ? "#d9efec" : "white",
      metalness: isSoftwareGl ? 0.15 : 0,
      roughness: isSoftwareGl ? 0.12 : 0.015,
      transmission: isSoftwareGl ? 0 : 1,
      transparent: isSoftwareGl,
      opacity: isSoftwareGl ? 0.72 : 1,
      thickness: 0.95,
      ior: 1.5,
      clearcoat: isSoftwareGl ? 0.9 : 0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 0.65,
      attenuationColor: "white",
      attenuationDistance: Infinity,
    });

    const group = new THREE.Group();
    const letters: THREE.Mesh<TextGeometry, THREE.MeshPhysicalMaterial>[] = [];
    let advance = 0;
    for (const character of (text.trim() || "BrightPeak").slice(0, 12)) {
      const geometry = new TextGeometry(character, {
        font,
        size: 1,
        depth: Math.max(0.08, Math.min(depth, 0.6)),
        curveSegments: isSoftwareGl ? 10 : 18,
        bevelEnabled: true,
        bevelSegments: isSoftwareGl ? 4 : 8,
        bevelSize: 0.035,
        bevelThickness: 0.065,
      });
      geometry.computeBoundingBox();
      const size = geometry.boundingBox!.getSize(new THREE.Vector3());
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(advance, -0.5, 0);
      advance += size.x + 0.045;
      letters.push(mesh);
      group.add(mesh);
    }
    group.position.x = -advance / 2;
    const pivot = new THREE.Group();
    pivot.rotation.x = -0.055;
    pivot.add(group);
    scene.add(pivot);

    // Subtle specular lighting + RoomEnvironment fallback so 3D glass letters stay crisp immediately
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    let fallbackEnv: THREE.WebGLRenderTarget | null = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = fallbackEnv.texture;
    roomEnv.dispose();

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(4, 6, 8);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x38d3c4, 0.9);
    rimLight.position.set(-6, -3, 5);
    scene.add(rimLight);

    const samples = isSoftwareGl ? 0 : 2;
    const colorTarget = new THREE.WebGLRenderTarget(1, 1, {
      type: isSoftwareGl ? THREE.UnsignedByteType : THREE.HalfFloatType,
      samples,
    });
    const maskTarget = new THREE.WebGLRenderTarget(1, 1, { samples });
    const maskMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    const composite = new THREE.Scene();
    const quadMaterial = new THREE.ShaderMaterial({
      uniforms: { color: { value: colorTarget.texture }, mask: { value: maskTarget.texture } },
      vertexShader: "varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: `uniform sampler2D color; uniform sampler2D mask; varying vec2 vUv;
        void main(){gl_FragColor=vec4(texture2D(color,vUv).rgb,texture2D(mask,vUv).r);
          #include <colorspace_fragment>
        }`,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), quadMaterial);
    composite.add(quad);
    const quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const black = new THREE.Color(0);

    let frame = 0;
    let disposed = false;
    let photo: THREE.CanvasTexture | null = null;
    let original: THREE.Texture | null = null;
    let environment: THREE.WebGLRenderTarget | null = null;
    let photograph: HTMLImageElement | null = null;
    const backdrop = document.createElement("canvas");
    const ctx = backdrop.getContext("2d")!;

    function render() {
      if (disposed || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (disposed) return;
        renderer.setRenderTarget(colorTarget);
        renderer.render(scene, camera);
        const background = scene.background;
        scene.background = black;
        scene.overrideMaterial = maskMaterial;
        renderer.setRenderTarget(maskTarget);
        renderer.render(scene, camera);
        scene.background = background;
        scene.overrideMaterial = null;
        renderer.setRenderTarget(null);
        renderer.render(composite, quadCamera);
      });
    }

    function sampleBackdrop() {
      if (!photograph || !photo) return;
      const box = element!.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const target = refractionTargetRef?.current;
      const ground = (target ?? element!).getBoundingClientRect();
      const cover = Math.max(
        ground.width / photograph.naturalWidth,
        ground.height / photograph.naturalHeight
      );
      const position = target
        ? getComputedStyle(target).backgroundPosition.split(" ")
        : ["50%", "50%"];
      const fraction = (value: string | undefined) =>
        value?.endsWith("%") ? parseFloat(value) / 100 : 0.5;
      backdrop.width = Math.max(1, Math.round(box.width * 1.5));
      backdrop.height = Math.max(1, Math.round(box.height * 1.5));
      ctx.setTransform(1.5, 0, 0, 1.5, 0, 0);
      ctx.drawImage(
        photograph,
        (ground.width - photograph.naturalWidth * cover) * fraction(position[0]) - box.x + ground.x,
        (ground.height - photograph.naturalHeight * cover) * fraction(position[1]) - box.y + ground.y,
        photograph.naturalWidth * cover,
        photograph.naturalHeight * cover
      );
      if (optics.current.refractionOverlay) {
        ctx.fillStyle = optics.current.refractionOverlay;
        ctx.fillRect(0, 0, box.width, box.height);
      }
      photo.needsUpdate = true;
    }

    refresh.current = () => {
      material.envMapIntensity = 0.4 + optics.current.edge * 0.55;
      if (!isSoftwareGl) {
        material.color
          .set("white")
          .lerp(new THREE.Color(optics.current.tint), optics.current.opacity * 0.04);
      }
      sampleBackdrop();
      render();
    };

    if (refractionImage) {
      new THREE.TextureLoader().load(
        refractionImage,
        (texture) => {
          if (disposed) {
            texture.dispose();
            return;
          }
          original = texture;
          photograph = texture.image;
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.mapping = THREE.EquirectangularReflectionMapping;
          environment = pmrem.fromEquirectangular(texture);
          scene.environment = environment.texture;
          fallbackEnv?.dispose();
          fallbackEnv = null;
          photo = new THREE.CanvasTexture(backdrop);
          photo.colorSpace = THREE.SRGBColorSpace;
          scene.background = photo;
          sampleBackdrop();
          render();
        },
        undefined,
        render
      );
    }

    const resize = () => {
      const { width, height } = element.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height);
      const dpr = renderer.getPixelRatio();
      colorTarget.setSize(Math.max(1, Math.round(width * dpr)), Math.max(1, Math.round(height * dpr)));
      maskTarget.setSize(Math.max(1, Math.round(width * dpr)), Math.max(1, Math.round(height * dpr)));
      camera.aspect = width / height;
      camera.position.set(
        0,
        0.035,
        Math.max(2.9, advance / (2 * Math.tan(THREE.MathUtils.degToRad(14)) * camera.aspect)) * 1.05 +
          depth +
          0.15
      );
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      sampleBackdrop();
      render();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();

    const context = gsap.context(() => {});
    const visibility = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        visibility.disconnect();
        if (reduced || intensity <= 0) return;
        context.add(() => {
          gsap.fromTo(
            letters.map((letter) => letter.rotation),
            { y: -0.27 * intensity, x: 0.12 * intensity },
            { y: 0, x: 0, duration: 1.4, stagger: 0.055, ease: "expo.out", onUpdate: render }
          );
          gsap.fromTo(
            letters.map((letter) => letter.position),
            { z: -0.5 * intensity },
            { z: 0, duration: 1.4, stagger: 0.055, ease: "expo.out", onUpdate: render }
          );
        });
      },
      { threshold: 0.12 }
    );
    visibility.observe(element);

    const toX = gsap.quickTo(pivot.rotation, "y", { duration: 0.8, ease: "power3.out", onUpdate: render });
    const toY = gsap.quickTo(pivot.rotation, "x", { duration: 0.8, ease: "power3.out", onUpdate: render });
    const move = (event: PointerEvent) => {
      if (reduced || event.pointerType !== "mouse") return;
      const box = element.getBoundingClientRect();
      toX(((event.clientX - box.x) / box.width - 0.5) * 0.18 * intensity);
      toY(((event.clientY - box.y) / box.height - 0.5) * 0.16 * intensity);
    };
    const leave = () => {
      toX(0);
      toY(-0.055);
    };
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", leave);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      context.revert();
      toX.tween.kill();
      toY.tween.kill();
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", leave);
      letters.forEach((letter) => letter.geometry.dispose());
      material.dispose();
      photo?.dispose();
      original?.dispose();
      environment?.dispose();
      fallbackEnv?.dispose();
      pmrem.dispose();
      colorTarget.dispose();
      maskTarget.dispose();
      maskMaterial.dispose();
      quad.geometry.dispose();
      quadMaterial.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      refresh.current = () => {};
    };
  }, [text, reduced, depth, intensity, dark, refractionImage, refractionTargetRef]);

  useEffect(() => refresh.current(), [opacity, edge, tint, blur, refractionOverlay]);

  return (
    <div
      ref={host}
      className="g-wordmark-canvas"
      data-renderer={available ? "webgl" : "fallback"}
      aria-hidden="true"
    >
      {!available && <span className="g-wordmark-fallback">{text}</span>}
    </div>
  );
}

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type GlassFooterLink = {
  label: string;
  href: string;
  onClick?: () => void;
};

export type GlassFooterLinkGroup = {
  title: string;
  links: GlassFooterLink[];
};

export type LiquidGlassWordmarkFooterProps = GlassProps & {
  wordmark?: string;
  brand?: string;
  brandIcon?: ReactNode;
  brandHref?: string;
  onBrandClick?: () => void;
  refractionImage?: string;
  refractionTargetRef?: RefObject<HTMLElement | null>;
  refractionOverlay?: string;
  title?: string;
  description?: string;
  groups: GlassFooterLinkGroup[];
  copyright?: string;
  bottomLinks?: ReactNode;
  onSubscribe?: (email: string) => Promise<void>;
  subscriptionNote?: string;
  depth?: number;
  motionIntensity?: number;
  rippleStrength?: number;
  cursorSize?: number;
  showCursor?: boolean;
};

export function LiquidGlassWordmarkFooter({
  wordmark = "BrightPeak",
  brand = "BrightPeak",
  brandIcon,
  brandHref = "/",
  onBrandClick,
  refractionImage,
  refractionTargetRef,
  refractionOverlay,
  title = "Strategy. Systems. Growth.",
  description = "Thoughtful web systems and growth architecture built for lasting clarity.",
  groups,
  copyright,
  bottomLinks,
  onSubscribe,
  subscriptionNote,
  depth = 0.3,
  motionIntensity = 1,
  rippleStrength = 1,
  cursorSize = 32,
  showCursor = true,
  motion = true,
  ...props
}: LiquidGlassWordmarkFooterProps) {
  const root = useRef<HTMLElement>(null);
  const formId = useId();
  const clipId = "footer-glass-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");
  const reduced = useReducedMotion() || !motion;

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(".g-footer-content", {
        y: 14,
        duration: 0.8,
        ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 92%", once: true },
      });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true }
  );

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!onSubscribe || status === "pending") return;
    const form = event.currentTarget;
    setStatus("pending");
    try {
      await onSubscribe(String(new FormData(form).get("email") ?? ""));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <GlassScope {...props} motion={motion}>
      <div className="g-footer-frame">
        <footer ref={root} className="g-footer" aria-label={brand}>
          <div
            className="g-footer-surface g-material"
            data-glass-optics="elastic"
            aria-hidden="true"
            style={{ clipPath: `url(#${clipId})` }}
          />
          <div className="g-footer-content">
            <div className="g-footer-intro">
              <a
                className="g-footer-brand"
                href={brandHref}
                aria-label={`${brand} home`}
                onClick={(e) => {
                  if (onBrandClick) {
                    e.preventDefault();
                    onBrandClick();
                  }
                }}
              >
                {brandIcon && (
                  <span aria-hidden="true" className="g-footer-brand-icon">
                    {brandIcon}
                  </span>
                )}
                <span>{brand}</span>
              </a>
              <h2>{title}</h2>
              <p>{description}</p>
              {onSubscribe && (
                <form className="g-footer-form" onSubmit={submit}>
                  <label className="g-visually-hidden" htmlFor={formId}>
                    Email address
                  </label>
                  <div className="g-footer-input">
                    <input
                      id={formId}
                      name="email"
                      type="email"
                      placeholder="Your email address"
                      autoComplete="email"
                      required
                      disabled={status === "pending"}
                    />
                    <button
                      type="submit"
                      aria-label="Request studio updates"
                      disabled={status === "pending"}
                    >
                      {status === "success" ? <Check /> : <ArrowRight />}
                    </button>
                  </div>
                  {subscriptionNote && <small>{subscriptionNote}</small>}
                  <p className="g-footer-status" role="status">
                    {status === "pending"
                      ? "Sending..."
                      : status === "success"
                      ? "Thanks — we received your email."
                      : status === "error"
                      ? "Please enter a valid email address and try again."
                      : ""}
                  </p>
                </form>
              )}
            </div>

            <div className="g-footer-links g-material" data-glass-light="static">
              {groups.map((group) => (
                <nav key={group.title} aria-label={group.title}>
                  <h3>{group.title}</h3>
                  {group.links.map((link) => (
                    <a
                      key={`${group.title}-${link.label}`}
                      href={link.href}
                      onClick={(e) => {
                        if (link.onClick) {
                          e.preventDefault();
                          link.onClick();
                        }
                      }}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  ))}
                </nav>
              ))}
            </div>
          </div>

          <div className="g-footer-bottom">
            <span className="g-footer-bottom-pill">{copyright ?? brand}</span>
            {bottomLinks ? (
              <div className="g-footer-bottom-pill">{bottomLinks}</div>
            ) : (
              <span className="g-footer-bottom-pill">
                <span className="g-footer-dot" aria-hidden="true" />
                Built with care.
              </span>
            )}
          </div>

          <Suspense
            fallback={
              <div className="g-wordmark-canvas">
                <span className="g-wordmark-fallback">{wordmark}</span>
              </div>
            }
          >
            <FooterGlassWordmark
              text={wordmark}
              reduced={reduced}
              depth={depth}
              intensity={motionIntensity}
              opacity={props.glass?.opacity}
              edge={props.glass?.edge}
              dark={props.theme === "dark"}
              refractionImage={refractionImage}
              refractionTargetRef={refractionTargetRef}
              refractionOverlay={refractionOverlay}
              tint={props.glass?.tint}
              blur={props.glass?.blur}
            />
          </Suspense>
        </footer>
        <GlassFooterMotion
          footerRef={root}
          clipId={clipId}
          reduced={reduced}
          intensity={motionIntensity}
          rippleStrength={rippleStrength}
          cursorSize={cursorSize}
          showCursor={showCursor}
        />
      </div>
    </GlassScope>
  );
}
