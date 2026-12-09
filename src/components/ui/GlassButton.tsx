import {
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { cn } from '../../lib/utils';

type GlassButtonSize = 'sm' | 'md' | 'lg';
type GlassButtonTone = 'dark' | 'teal' | 'light' | 'water';

interface GlassButtonBaseProps {
  children: ReactNode;
  size?: GlassButtonSize;
  tone?: GlassButtonTone;
  className?: string;
}

type GlassButtonAsButton = GlassButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
  };

type GlassButtonAsAnchor = GlassButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
  };

type GlassButtonAsSpan = GlassButtonBaseProps & {
  as: 'span';
};

export type GlassButtonProps =
  | GlassButtonAsButton
  | GlassButtonAsAnchor
  | GlassButtonAsSpan;

const SIZE_CLASSES: Record<GlassButtonSize, string> = {
  sm: 'min-h-[38px] px-3.5 sm:px-4 py-1.5 text-xs gap-2',
  md: 'min-h-[40px] sm:min-h-[42px] px-4 sm:px-5 py-2 text-[13.5px] sm:text-sm gap-2',
  lg: 'min-h-[46px] sm:min-h-[50px] px-5 sm:px-7 py-2.5 sm:py-3 text-sm sm:text-[15px] gap-2 sm:gap-2.5',
};

/**
 * Waterline liquid-glass pill button with live pointer meniscus sheen and tap water ripple.
 * - 'water': signature clear crystal-water droplet pill (1:1 match with LiquidNavbar & filter tabs)
 * - 'teal': primary BrightPeak liquid-teal glass pill (white text)
 * - 'light': frosted mist-aqua glass pill for white/light backgrounds (#011E25 ink)
 * - 'dark': smoked midnight-teal glass pill for dark / photographic overlays (#F2F8F6 ink)
 */
export function GlassButton(props: GlassButtonProps) {
  const { children, size = 'md', tone = 'dark', className } = props;
  const [ripple, setRipple] = useState<{ x: number; y: number; key: number } | null>(null);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--gx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--gy', `${e.clientY - rect.top}px`);
  };

  const handlePointerDown = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      key: Date.now(),
    });
  };

  const isWater = tone === 'water';

  const rimClass = isWater
    ? 'glass-btn-rim-water p-[4px]'
    : tone === 'teal'
      ? 'glass-btn-rim-teal p-[1.25px]'
      : tone === 'light'
        ? 'glass-btn-rim-light p-[1.25px]'
        : 'glass-btn-rim p-[1.25px]';

  const surfaceClass = isWater
    ? 'glass-btn-surface-water text-[#011E25] group-hover/glass:text-[#02998D]'
    : tone === 'teal'
      ? 'glass-btn-surface-teal text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.62),inset_0_-2px_6px_rgba(1,30,37,0.28)]'
      : tone === 'light'
        ? 'glass-btn-surface-light text-[#011E25] group-hover/glass:text-[#02998D] shadow-[inset_0_1px_1px_rgba(255,255,255,0.94),inset_0_-2px_5px_rgba(2,153,141,0.16)]'
        : 'glass-btn-surface text-[#F2F8F6] group-hover/glass:text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.38),inset_0_-2px_6px_rgba(1,30,37,0.42)]';

  const outerShadowClass = isWater
    ? 'hover:shadow-[0_12px_30px_-10px_rgba(2,153,141,0.34),0_2px_8px_rgba(1,30,37,0.08)]'
    : tone === 'teal'
      ? 'shadow-[0_10px_28px_-10px_rgba(2,153,141,0.45)] hover:shadow-[0_14px_34px_-8px_rgba(2,153,141,0.56)]'
      : tone === 'light'
        ? 'shadow-[0_10px_26px_-12px_rgba(1,30,37,0.24)] hover:shadow-[0_12px_28px_-10px_rgba(2,153,141,0.28)]'
        : 'shadow-[0_12px_32px_-10px_rgba(1,30,37,0.42)] hover:shadow-[0_16px_38px_-10px_rgba(2,153,141,0.32)]';

  const wrapperClass = cn(
    rimClass,
    'group/glass relative inline-flex max-w-full rounded-full whitespace-nowrap shrink-0 transition-[transform,box-shadow] duration-200 ease-peak hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:pointer-events-none',
    outerShadowClass,
    props.as !== 'span' &&
      'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#02998D]',
    className
  );

  const rippleRingColor =
    tone === 'teal' || tone === 'dark'
      ? 'border-white/75 bg-white/15'
      : 'border-[#02998D]/55 bg-[#02998D]/10';

  const innerContent = (
    <span
      className={cn(
        surfaceClass,
        'relative overflow-hidden inline-flex items-center justify-center rounded-full w-full h-full font-medium tracking-[-0.01em] transition-[color,box-shadow,background] duration-200',
        SIZE_CLASSES[size]
      )}
    >
      {/* Live pointer-following liquid meniscus sheen */}
      <span
        aria-hidden="true"
        className="glass-btn-meniscus pointer-events-none absolute inset-0 rounded-full"
      />
      {/* Tap expanding liquid water ripple */}
      {ripple && (
        <span
          key={ripple.key}
          aria-hidden="true"
          onAnimationEnd={() => setRipple(null)}
          style={{ left: ripple.x, top: ripple.y }}
          className={cn(
            'glass-water-ripple pointer-events-none absolute w-24 h-24 rounded-full border',
            rippleRingColor
          )}
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-[inherit]">
        {children}
      </span>
    </span>
  );

  if (props.as === 'span') {
    return <span className={wrapperClass}>{innerContent}</span>;
  }

  if (props.as === 'a') {
    const {
      as: _as,
      children: _children,
      size: _size,
      tone: _tone,
      className: _cls,
      onPointerMove,
      onPointerDown,
      ...anchorProps
    } = props;
    return (
      <a
        {...anchorProps}
        onPointerMove={(e) => {
          handlePointerMove(e);
          onPointerMove?.(e);
        }}
        onPointerDown={(e) => {
          handlePointerDown(e);
          onPointerDown?.(e);
        }}
        className={wrapperClass}
      >
        {innerContent}
      </a>
    );
  }

  const {
    as: _as,
    children: _children,
    size: _size,
    tone: _tone,
    className: _cls,
    type = 'button',
    onPointerMove,
    onPointerDown,
    ...buttonProps
  } = props;

  return (
    <button
      {...buttonProps}
      type={type}
      onPointerMove={(e) => {
        handlePointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerDown={(e) => {
        handlePointerDown(e);
        onPointerDown?.(e);
      }}
      className={wrapperClass}
    >
      {innerContent}
    </button>
  );
}
