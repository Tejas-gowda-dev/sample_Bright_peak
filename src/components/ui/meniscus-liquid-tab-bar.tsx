/**
 * Meniscus — Liquid Navigation Bar (Teal Liquid Glass Edition)
 * Adapted with refractive frosted-glass meniscus socket & liquid-glass bead.
 */
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

export type MeniscusItem = {
  label: string;
  /** 24×24 stroke icon or custom ReactNode */
  icon: ReactNode;
  /** Bead colour while this tab is selected */
  accent: string;
  /** Optional href or click callback for router integration */
  href?: string;
  onClick?: () => void;
};

export const DEFAULT_ITEMS: MeniscusItem[] = [
  {
    label: "Home",
    accent: "#02998D",
    icon: (
      <>
        <path d="M3.5 10.6 12 3.9l8.5 6.7" />
        <path d="M5.7 9.2v9.1a1.6 1.6 0 0 0 1.6 1.6h9.4a1.6 1.6 0 0 0 1.6-1.6V9.2" />
        <path d="M9.9 19.9v-4.8a1.2 1.2 0 0 1 1.2-1.2h1.8a1.2 1.2 0 0 1 1.2 1.2v4.8" />
      </>
    ),
  },
  {
    label: "Services",
    accent: "#04B4A5",
    icon: (
      <>
        <path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" />
        <path d="m3 12 9 4.5 9-4.5" />
        <path d="m3 16.5 9 4.5 9-4.5" />
      </>
    ),
  },
  {
    label: "Industries",
    accent: "#0D9488",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12h17M12 3.5c2.6 2.4 2.6 14.6 0 17M12 3.5c-2.6 2.4-2.6 14.6 0 17" />
      </>
    ),
  },
  {
    label: "About",
    accent: "#0891B2",
    icon: (
      <>
        <circle cx="12" cy="8.5" r="3.7" />
        <path d="M4.9 20.1a7.35 7.35 0 0 1 14.2 0" />
      </>
    ),
  },
  {
    label: "Resources",
    accent: "#0284C7",
    icon: (
      <>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </>
    ),
  },
];

const PALETTE = {
  glass: {
    plateHi: "rgba(255, 255, 255, 0.34)",
    plateMid: "rgba(238, 251, 249, 0.18)",
    plateLo: "rgba(214, 242, 238, 0.26)",
    rimTop: "rgba(255, 255, 255, 0.96)",
    rimBot: "rgba(255, 255, 255, 0.42)",
    rimHi: 1,
    rimLo: 0.72,
    iconOff: "#011E25",
    iconOn: "#FFFFFF",
    labelOff: "#011E25",
    labelOn: "#011E25",
    shadow: "rgba(1, 30, 37, 0.14)",
    cast: "rgba(2, 153, 141, 0.20)",
  },
  light: {
    plateHi: "rgba(255, 255, 255, 0.92)",
    plateMid: "rgba(244, 249, 248, 0.86)",
    plateLo: "rgba(232, 244, 242, 0.82)",
    rimTop: "#ffffff",
    rimBot: "rgba(2, 153, 141, 0.22)",
    rimHi: 1,
    rimLo: 0.45,
    iconOff: "#466067",
    iconOn: "#FFFFFF",
    labelOff: "#466067",
    labelOn: "#011E25",
    shadow: "rgba(1, 30, 37, 0.16)",
    cast: "rgba(1, 30, 37, 0.22)",
  },
  dark: {
    plateHi: "rgba(7, 38, 46, 0.84)",
    plateMid: "rgba(4, 27, 34, 0.80)",
    plateLo: "rgba(1, 18, 23, 0.88)",
    rimTop: "rgba(56, 211, 196, 0.55)",
    rimBot: "rgba(255, 255, 255, 0.08)",
    rimHi: 0.85,
    rimLo: 0.14,
    iconOff: "#9CC5C0",
    iconOn: "#FFFFFF",
    labelOff: "#9CC5C0",
    labelOn: "#38D3C4",
    shadow: "rgba(0, 0, 0, 0.48)",
    cast: "rgba(0, 0, 0, 0.68)",
  },
} as const;

export type MeniscusTabBarProps = {
  items?: MeniscusItem[];
  /** Selected index (controlled). Pass -1 for no active selection (flat glass surface). */
  value?: number;
  defaultValue?: number;
  onChange?: (index: number, item: MeniscusItem) => void;
  theme?: "glass" | "light" | "dark";
  /** Spring stiffness for a tap; lower is slower */
  stiffness?: number;
  /** How much the surface leans and stretches with speed, 0–1.5 */
  liquid?: number;
  /** Bar height in px */
  height?: number;
  /** Always keep tab labels visible even when unselected */
  alwaysShowLabels?: boolean;
  ariaLabel?: string;
  className?: string;
};

type Geo = {
  W: number;
  H: number;
  R: number;
  D: number;
  RB: number;
  S: number;
  slots: number[];
  span: number;
};

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const smooth = (t: number) => t * t * (3 - 2 * t);
// Half-width of a socket built from a shoulder of radius s tangent to the top
// edge and a bowl of radius rb centred at (·, by): external tangency.
const reach = (s: number, rb: number, by: number) =>
  Math.sqrt(Math.max((s + rb) ** 2 - (s - by) ** 2, 1));

const hexRgb = (s: string): [number, number, number] => {
  const h = s.trim().replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mixRgb = (a: number[], b: number[], t: number) =>
  `${Math.round(a[0] + (b[0] - a[0]) * t)} ${Math.round(a[1] + (b[1] - a[1]) * t)} ${Math.round(a[2] + (b[2] - a[2]) * t)}`;

function flatPath(g: Geo) {
  const { W, H, R } = g;
  const n = (v: number) => v.toFixed(2);
  return (
    `M0 ${n(R)}A${n(R)} ${n(R)} 0 0 1 ${n(R)} 0` +
    `L${n(W - R)} 0A${n(R)} ${n(R)} 0 0 1 ${n(W)} ${n(R)}` +
    `L${n(W)} ${n(H - R)}A${n(R)} ${n(R)} 0 0 1 ${n(W - R)} ${n(H)}` +
    `L${n(R)} ${n(H)}A${n(R)} ${n(R)} 0 0 1 0 ${n(H - R)}Z`
  );
}

/* One closed path. Along the top edge the flat run is interrupted by a socket
   of three tangent arcs: a convex shoulder down, a concave bowl that wraps the
   bead, and a shoulder back up. The two shoulder radii are independent; that
   is where the liquid lives. */
function socketPath(g: Geo, bx: number, rb: number, sL: number, sR: number) {
  const { W, H, R } = g;
  const by = 0;
  const wing = (s: number, side: number) => {
    const L = s + rb;
    const sx = bx + side * reach(s, rb, by);
    return { sx, tx: sx + ((bx - sx) / L) * s, ty: s + ((by - s) / L) * s };
  };
  const A = wing(sL, -1);
  const B = wing(sR, 1);
  const a0 = Math.atan2(A.ty - by, A.tx - bx);
  const a1 = Math.atan2(B.ty - by, B.tx - bx);
  let sweep = ((a0 - a1) * 180) / Math.PI;
  while (sweep < 0) sweep += 360;
  const large = sweep > 180 ? 1 : 0;
  const n = (v: number) => v.toFixed(2);
  return (
    `M0 ${n(R)}A${n(R)} ${n(R)} 0 0 1 ${n(R)} 0` +
    `L${n(clamp(A.sx, R, W - R))} 0` +
    `A${n(sL)} ${n(sL)} 0 0 1 ${n(A.tx)} ${n(A.ty)}` +
    `A${n(rb)} ${n(rb)} 0 ${large} 0 ${n(B.tx)} ${n(B.ty)}` +
    `A${n(sR)} ${n(sR)} 0 0 1 ${n(clamp(B.sx, R, W - R))} 0` +
    `L${n(W - R)} 0A${n(R)} ${n(R)} 0 0 1 ${n(W)} ${n(R)}` +
    `L${n(W)} ${n(H - R)}A${n(R)} ${n(R)} 0 0 1 ${n(W - R)} ${n(H)}` +
    `L${n(R)} ${n(H)}A${n(R)} ${n(R)} 0 0 1 0 ${n(H - R)}Z`
  );
}

export default function MeniscusTabBar({
  items = DEFAULT_ITEMS,
  value,
  defaultValue = 0,
  onChange,
  theme = "glass",
  stiffness = 140,
  liquid = 1,
  height = 64,
  alwaysShowLabels = true,
  ariaLabel = "Sections",
  className = "",
}: MeniscusTabBarProps) {
  const pal = PALETTE[theme];
  const uid = useId().replace(/:/g, "");
  const [inner, setInner] = useState(defaultValue);
  const rawVal = value !== undefined ? value : inner;
  const hasSelection = rawVal >= 0 && rawVal < items.length;
  const current = hasSelection ? clamp(rawVal, 0, items.length - 1) : -1;
  const [ready, setReady] = useState(false);

  const dockRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const clipPathRef = useRef<SVGPathElement>(null);
  const sheenPathRef = useRef<SVGPathElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const beadRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Mutable animation state lives in refs: the spring runs outside React.
  const geo = useRef<Geo>({
    W: 0,
    H: 0,
    R: 17,
    D: 46,
    RB: 28,
    S: 10,
    slots: [],
    span: 80,
  });
  const sim = useRef({
    x: 0,
    v: 0,
    target: 0,
    dragging: false,
    raf: 0,
    last: 0,
    active: hasSelection,
  });
  sim.current.active = hasSelection || sim.current.dragging;

  const drag = useRef({ pid: -1, startX: 0, suppress: false });
  const accents = useRef<number[][]>([]);
  accents.current = items.map((it) => hexRgb(it.accent));
  const opts = useRef({ stiffness, liquid });
  opts.current = { stiffness, liquid };

  const reduced = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const paint = useCallback(() => {
    const g = geo.current;
    const s = sim.current;
    const path = pathRef.current;
    const clipPath = clipPathRef.current;
    const sheenPath = sheenPathRef.current;
    const bead = beadRef.current;
    const dock = dockRef.current;
    if (!path || !bead || !dock || !g.slots.length) return;

    if (!s.active && !s.dragging) {
      const dFlat = flatPath(g);
      path.setAttribute("d", dFlat);
      clipPath?.setAttribute("d", dFlat);
      sheenPath?.setAttribute("d", dFlat);
      g.slots.forEach((_, i) => {
        tabRefs.current[i]?.style.setProperty("--mn-t", "0");
      });
      return;
    }

    // q = signed speed, −1…1. The trailing shoulder draws out long, the
    // leading one tightens, so the socket smears behind the weight in it.
    const q =
      clamp(s.v / 1100, -1, 1) * (s.dragging ? 0.5 : 1) * opts.current.liquid;
    const mag = Math.abs(q);
    const sL = clamp(
      g.S * (1 + 0.06 * mag + 0.4 * q),
      g.S * 0.55,
      g.S * 2.1,
    );
    const sR = clamp(
      g.S * (1 + 0.06 * mag - 0.4 * q),
      g.S * 0.55,
      g.S * 2.1,
    );
    const dSocket = socketPath(g, s.x, g.RB, sL, sR);
    path.setAttribute("d", dSocket);
    clipPath?.setAttribute("d", dSocket);
    sheenPath?.setAttribute("d", dSocket);

    // Volume-preserving squash along the travel.
    const sx = 1 + 0.06 * Math.min(mag, 1);
    bead.style.transform = `translate3d(${s.x.toFixed(2)}px,0,0) scale(${sx.toFixed(3)},${(1 / sx).toFixed(3)})`;

    // Icons rise into the bead as it passes over them.
    let near = 0;
    let nd = Infinity;
    g.slots.forEach((slot, i) => {
      const dx = Math.abs(s.x - slot);
      if (dx < nd) {
        nd = dx;
        near = i;
      }
      tabRefs.current[i]?.style.setProperty(
        "--mn-t",
        smooth(clamp(1 - dx / (g.span * 0.55), 0, 1)).toFixed(3),
      );
    });
    const side = s.x >= g.slots[near] ? 1 : -1;
    const other = clamp(near + side, 0, g.slots.length - 1);
    const t =
      other === near ? 0 : clamp(Math.abs(s.x - g.slots[near]) / g.span, 0, 1);
    const ac = accents.current;
    if (ac[near] && ac[other]) {
      dock.style.setProperty("--mn-glow", mixRgb(ac[near], ac[other], t));
    }
  }, []);

  const loop = useCallback(
    (now: number) => {
      const s = sim.current;
      s.raf = 0;
      const dt = Math.min((now - s.last) / 1000, 1 / 30);
      s.last = now;
      // Critically damped (ζ = 1): it arrives without overshoot or wobble.
      const K = s.dragging ? 900 : opts.current.stiffness;
      const C = 2 * Math.sqrt(K);
      let step = dt;
      while (step > 0) {
        const h = Math.min(step, 1 / 240);
        s.v += (-K * (s.x - s.target) - C * s.v) * h;
        s.x += s.v * h;
        step -= h;
      }
      if (
        Math.abs(s.x - s.target) > 0.05 ||
        Math.abs(s.v) > 0.6 ||
        s.dragging
      ) {
        paint();
        s.raf = requestAnimationFrame(loop);
      } else {
        s.x = s.target;
        s.v = 0;
        paint();
      }
    },
    [paint],
  );

  const run = useCallback(() => {
    const s = sim.current;
    if (s.raf) return;
    s.last = performance.now();
    s.raf = requestAnimationFrame(loop);
  }, [loop]);

  const jumpTo = useCallback(
    (to: number, animate: boolean) => {
      const s = sim.current;
      s.target = to;
      if (!animate || (reduced() && !s.dragging)) {
        s.x = to;
        s.v = 0;
        paint();
        return;
      }
      run();
    },
    [paint, run],
  );

  // Every dimension is derived from the measured bar.
  const measure = useCallback(() => {
    const dock = dockRef.current;
    if (!dock) return false;
    const r = dock.getBoundingClientRect();
    const W = Math.round(r.width);
    const H = Math.round(r.height);
    if (W < 40 || H < 30) return false;
    const g = geo.current;
    g.slots = tabRefs.current.map((t) => {
      if (!t) return 0;
      const b = t.getBoundingClientRect();
      return b.left - r.left + b.width / 2;
    });
    g.span = g.slots.length > 1 ? g.slots[1] - g.slots[0] : W;
    g.W = W;
    g.H = H;
    g.R = clamp(H * 0.28, 14, 24);
    let D = Math.min(H * 0.66, g.span * 0.72);
    const room = g.slots[0] - g.R - 4;
    for (let i = 0; i < 3; i++) {
      const hw = reach(D * 0.22, D / 2 + 5, 0);
      if (hw <= room) break;
      D *= room / hw;
    }
    g.D = Math.max(Math.round(D), 28);
    g.S = g.D * 0.22;
    g.RB = g.D / 2 + 5;
    svgRef.current?.setAttribute("viewBox", `0 0 ${W} ${H}`);
    dock.style.setProperty("--mn-bead", `${g.D}px`);
    dock.style.setProperty(
      "--mn-rise",
      `${(alwaysShowLabels ? H * 0.37 : H * 0.5).toFixed(1)}px`,
    );
    dock.style.setProperty("--mn-r", `${g.R.toFixed(1)}px`);
    return true;
  }, [alwaysShowLabels]);

  const currentRef = useRef(current);
  currentRef.current = current;

  useLayoutEffect(() => {
    const dock = dockRef.current;
    if (!dock) return;
    const layout = () => {
      if (!measure()) return;
      const s = sim.current;
      if (s.raf) cancelAnimationFrame(s.raf);
      s.raf = 0;
      const idx = currentRef.current >= 0 ? currentRef.current : 0;
      s.x = s.target = geo.current.slots[idx] ?? 0;
      s.v = 0;
      paint();
      setReady(true);
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(dock);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(sim.current.raf);
      sim.current.raf = 0;
    };
  }, [measure, paint, items.length]);

  // Follow the selected index (internal or controlled) with the spring.
  const first = useRef(true);
  const prevWasActive = useRef(hasSelection);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      prevWasActive.current = hasSelection;
      return;
    }
    if (!hasSelection) {
      prevWasActive.current = false;
      paint();
      return;
    }
    const slot = geo.current.slots[current];
    if (slot !== undefined) {
      // If transitioning from unselected (-1) to selected, snap x to the clicked tab first
      const shouldAnimate = prevWasActive.current;
      prevWasActive.current = true;
      jumpTo(slot, shouldAnimate);
    }
  }, [current, hasSelection, jumpTo, paint]);

  const select = (i: number, focus = false) => {
    const n = (i + items.length) % items.length;
    if (value === undefined) setInner(n);
    const chosen = items[n];
    onChange?.(n, chosen);
    chosen?.onClick?.();
    if (n === current && geo.current.slots[n] !== undefined) {
      jumpTo(geo.current.slots[n], true);
    }
    if (focus) tabRefs.current[n]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const step = (
      { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<
        string,
        number
      >
    )[e.key];
    let next: number | null = null;
    const base = current >= 0 ? current : 0;
    if (step) next = base + step;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    if (next === null) return;
    e.preventDefault();
    select(next, true);
  };

  // Drag the bead: the surface follows the finger and snaps on release.
  const onPointerDown = (e: ReactPointerEvent) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    drag.current = { pid: e.pointerId, startX: e.clientX, suppress: false };
  };
  const onPointerMove = (e: ReactPointerEvent) => {
    const d = drag.current;
    const s = sim.current;
    const dock = dockRef.current;
    if (e.pointerId !== d.pid || !dock) return;
    if (!s.dragging && Math.abs(e.clientX - d.startX) < 7) return;
    if (!s.dragging) {
      s.dragging = true;
      s.active = true;
      d.suppress = true;
      dock.dataset.dragging = "";
      dock.setPointerCapture(d.pid);
    }
    e.preventDefault();
    const g = geo.current;
    s.target = clamp(
      e.clientX - dock.getBoundingClientRect().left,
      g.slots[0],
      g.slots[g.slots.length - 1],
    );
    run();
  };
  const release = (e: ReactPointerEvent) => {
    const d = drag.current;
    const s = sim.current;
    if (e.pointerId !== d.pid) return;
    d.pid = -1;
    if (!s.dragging) return;
    s.dragging = false;
    delete dockRef.current?.dataset.dragging;
    let near = 0;
    let nd = Infinity;
    geo.current.slots.forEach((slot, i) => {
      const dist = Math.abs(s.target - slot);
      if (dist < nd) {
        nd = dist;
        near = i;
      }
    });
    select(near);
    setTimeout(() => {
      drag.current.suppress = false;
    }, 0);
  };

  const beadVisible = ready && (hasSelection || sim.current.dragging);

  return (
    <div
      ref={dockRef}
      className={`mn-dock relative w-full max-w-[480px] select-none ${className}`}
      style={{
        height,
        touchAction: "pan-y",
        WebkitTapHighlightColor: "transparent",
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={release}
      onPointerCancel={release}
    >
      <style>{`
        .mn-dock { --mn-glow: 2 153 141; --mn-bead: 44px; --mn-rise: 24px; --mn-r: 18px; }
        .mn-tab { --mn-t: 0; }
        .mn-icon {
          transform: translate(-50%, -50%) translateY(calc(var(--mn-t) * var(--mn-rise) * -1));
          will-change: transform;
        }
        .mn-label-auto {
          opacity: 0;
          transform: translateY(calc((1 - var(--mn-t)) * 6px));
        }
        .mn-tab[aria-selected="true"] .mn-label-auto,
        .mn-dock[data-dragging] .mn-label-auto {
          opacity: var(--mn-t);
        }
        .mn-label-always {
          opacity: calc(0.78 + var(--mn-t) * 0.22);
          transform: translateY(calc(var(--mn-t) * -1px));
          transition: opacity 0.2s ease, color 0.2s ease;
        }
        .mn-bead {
          background:
            radial-gradient(circle at 28% 22%, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.28) 28%, transparent 56%),
            radial-gradient(circle at 74% 82%, rgba(56, 211, 196, 0.65) 0%, transparent 62%),
            linear-gradient(165deg, color-mix(in srgb, rgb(var(--mn-glow)) 58%, rgba(255, 255, 255, 0.85)) 0%, color-mix(in srgb, rgb(var(--mn-glow)) 74%, transparent) 58%, color-mix(in srgb, rgb(var(--mn-glow)) 82%, rgba(1, 30, 37, 0.7)) 100%);
          backdrop-filter: blur(16px) saturate(200%) brightness(1.08);
          -webkit-backdrop-filter: blur(16px) saturate(200%) brightness(1.08);
          box-shadow:
            0 0 0 1px rgba(255, 255, 255, 0.88),
            0 0 22px 2px rgb(var(--mn-glow) / 0.36),
            0 12px 22px -6px rgba(1, 30, 37, 0.28),
            inset 0 2px 4px rgba(255, 255, 255, 0.92),
            inset 0 -3px 7px rgba(1, 30, 37, 0.2);
        }
      `}</style>

      {/* Soft liquid-glass ground ambient shadow, kept under the lower half */}
      <span
        aria-hidden
        className="pointer-events-none absolute rounded-full"
        style={{
          inset: "48% 6% 6% 6%",
          background: "transparent",
          boxShadow: `0 10px 24px -8px ${pal.cast}, 0 24px 48px -18px ${pal.cast}`,
        }}
      />

      {/* Frosted Liquid Glass Backdrop Layer clipped to the dynamic meniscus socket path */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          clipPath: `url(#mn-clip-${uid})`,
          WebkitClipPath: `url(#mn-clip-${uid})`,
          backdropFilter: "blur(24px) saturate(195%) brightness(1.06)",
          WebkitBackdropFilter: "blur(24px) saturate(195%) brightness(1.06)",
        }}
      />

      <svg
        ref={svgRef}
        aria-hidden
        focusable="false"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        style={{ filter: `drop-shadow(0 8px 20px ${pal.shadow})` }}
      >
        <defs>
          <clipPath id={`mn-clip-${uid}`} clipPathUnits="userSpaceOnUse">
            <path ref={clipPathRef} />
          </clipPath>
          <linearGradient id={`mn-plate-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={pal.plateHi} />
            <stop offset="0.48" stopColor={pal.plateMid} />
            <stop offset="1" stopColor={pal.plateLo} />
          </linearGradient>
          <linearGradient id={`mn-sheen-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.24" />
            <stop offset="0.42" stopColor="#ffffff" stopOpacity="0.02" />
            <stop offset="1" stopColor="#38D3C4" stopOpacity="0.10" />
          </linearGradient>
          <linearGradient id={`mn-rim-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0"
              stopColor={pal.rimTop}
              stopOpacity={pal.rimHi}
            />
            <stop
              offset="1"
              stopColor={pal.rimBot}
              stopOpacity={pal.rimLo}
            />
          </linearGradient>
        </defs>
        <path
          ref={pathRef}
          fill={`url(#mn-plate-${uid})`}
          stroke={`url(#mn-rim-${uid})`}
          strokeWidth={1.35}
        />
        <path
          ref={sheenPathRef}
          fill={`url(#mn-sheen-${uid})`}
          stroke="none"
        />
      </svg>

      {/* Floating Teal Liquid Glass Bead */}
      <span
        ref={beadRef}
        aria-hidden
        className="mn-bead pointer-events-none absolute left-0 top-0 rounded-full"
        style={{
          width: "var(--mn-bead)",
          height: "var(--mn-bead)",
          margin: "calc(var(--mn-bead) / -2) 0 0 calc(var(--mn-bead) / -2)",
          opacity: beadVisible ? 1 : 0,
          transition: "opacity .26s ease",
          willChange: "transform",
        }}
      />

      <div
        role="tablist"
        aria-label={ariaLabel}
        onKeyDown={onKeyDown}
        className="absolute inset-0 flex"
        style={{ paddingInline: "clamp(16px, 6.5%, 34px)" }}
      >
        {items.map((it, i) => {
          const isSelected = i === current;
          return (
            <button
              key={it.label}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected || (current < 0 && i === 0) ? 0 : -1}
              onClick={() => {
                if (!drag.current.suppress) select(i);
              }}
              className="mn-tab group relative block h-full flex-1 cursor-pointer rounded-[14px] border-0 bg-transparent p-0 outline-none focus-visible:ring-2 focus-visible:ring-inset"
              style={{ ["--tw-ring-color" as string]: it.accent }}
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className={`mn-icon absolute left-1/2 ${
                  alwaysShowLabels
                    ? "top-[38%] h-[18px] w-[18px]"
                    : "top-1/2 h-5 w-5"
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth={1.85}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  color: `color-mix(in srgb, ${pal.iconOff} calc((1 - var(--mn-t)) * 100%), ${pal.iconOn})`,
                }}
              >
                {it.icon}
              </svg>
              <span
                className={`${
                  alwaysShowLabels ? "mn-label-always" : "mn-label-auto"
                } pointer-events-none absolute inset-x-0 bottom-[12%] whitespace-nowrap text-[11px] font-semibold tracking-[.01em]`}
                style={{
                  color: isSelected
                    ? theme === "dark"
                      ? it.accent
                      : pal.labelOn
                    : pal.labelOff,
                }}
              >
                {it.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
