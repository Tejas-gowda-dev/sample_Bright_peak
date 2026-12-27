import {
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { cn } from '../../lib/utils';

type GlassButtonSize = 'sm' | 'md' | 'lg';
type GlassButtonTone = 'dark' | 'teal' | 'light' | 'water' | 'orange' | 'whatsapp' | 'navy';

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
  sm: 'min-h-[38px] px-4 py-2 text-xs gap-2',
  md: 'min-h-[42px] px-5 py-2.5 text-sm gap-2',
  lg: 'min-h-[48px] px-6 py-3 text-[15px] gap-2.5',
};

const TONE_CLASSES: Record<GlassButtonTone, string> = {
  teal: 'waterline-btn-teal',
  dark: 'waterline-btn-dark',
  light: 'waterline-btn-light',
  water: 'waterline-btn-water',
  orange: 'waterline-btn-orange',
  whatsapp: 'waterline-btn-whatsapp',
  navy: 'waterline-btn-navy',
};

interface RippleSpec {
  id: number;
  x: number;
  y: number;
}

export function GlassButton(props: GlassButtonProps) {
  const { children, size = 'md', tone = 'water', className } = props;
  const [ripples, setRipples] = useState<RippleSpec[]>([]);
  const nextId = useRef(0);

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
    e.currentTarget.style.setProperty('--gx', `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty('--gy', `${y.toFixed(1)}%`);
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = ++nextId.current;
    setRipples((prev) => [...prev.slice(-2), { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 560);
  };

  const baseClass = cn(
    'group/glass waterline-btn inline-flex items-center justify-center max-w-full font-medium whitespace-nowrap shrink-0 disabled:opacity-60 disabled:pointer-events-none',
    SIZE_CLASSES[size],
    TONE_CLASSES[tone],
    props.as !== 'span' &&
      'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B8A9]',
    className
  );

  const innerContent = (
    <>
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="glass-water-ripple pointer-events-none absolute z-0 w-24 h-24 rounded-full"
          style={{
            left: r.x,
            top: r.y,
            background:
              tone === 'teal' || tone === 'dark'
                ? 'radial-gradient(circle, rgba(255,255,255,0.48) 0%, rgba(0,184,169,0.18) 52%, transparent 74%)'
                : 'radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(0,184,169,0.22) 52%, transparent 74%)',
          }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  );

  if (props.as === 'span') {
    return <span className={baseClass}>{innerContent}</span>;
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
        className={baseClass}
        onPointerMove={(e) => {
          handlePointerMove(e);
          onPointerMove?.(e);
        }}
        onPointerDown={(e) => {
          handlePointerDown(e);
          onPointerDown?.(e);
        }}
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
      className={baseClass}
      onPointerMove={(e) => {
        handlePointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerDown={(e) => {
        handlePointerDown(e);
        onPointerDown?.(e);
      }}
    >
      {innerContent}
    </button>
  );
}
