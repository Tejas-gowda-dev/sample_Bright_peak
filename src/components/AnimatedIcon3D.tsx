import type { ComponentType } from 'react';
import { useState } from 'react';

export interface AnimatedIcon3DProps {
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  theme?: 'light' | 'dark' | 'teal';
  size?: 'sm' | 'md' | 'lg';
  floatDelay?: number;
  reducedMotion?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: {
    box: 'w-11 h-11',
    icon: 'w-5 h-5',
    radius: 'rounded-lg',
  },
  md: {
    box: 'w-14 h-14',
    icon: 'w-6 h-6',
    radius: 'rounded-xl',
  },
  lg: {
    box: 'w-16 h-16',
    icon: 'w-7 h-7',
    radius: 'rounded-xl',
  },
};

const THEME_MAP = {
  light: {
    backPlate: 'bg-[#DCE8E4] border border-[#DCE8E4]',
    midPlate: 'bg-white border border-[#DCE8E4]',
    accentFace: 'bg-[#F2F8F6] border border-[#DCE8E4]',
    iconColor: 'text-[#02998D]',
    cornerAccent: 'bg-[#02998D]',
  },
  dark: {
    backPlate: 'bg-[#011E25] border border-[#123640]',
    midPlate: 'bg-[#062831] border border-[#123640]',
    accentFace: 'bg-[#03232B] border border-[#123640]',
    iconColor: 'text-[#38D3C4]',
    cornerAccent: 'bg-[#02998D]',
  },
  teal: {
    backPlate: 'bg-[#011E25] border border-[#123640]',
    midPlate: 'bg-[#017D75] border border-[#02998D]',
    accentFace: 'bg-[#02998D] border border-[#38D3C4]/40',
    iconColor: 'text-white',
    cornerAccent: 'bg-[#F2F8F6]',
  },
};

/**
 * Sculpted CSS-3D spatial icon emblem using strictly BrightPeak brand colors.
 * Renders a layered isometric stack (depth base + structural mid-plate + elevated foreground icon)
 * with smooth hover tilt and subtle continuous float animation.
 */
export function AnimatedIcon3D({
  icon: Icon,
  theme = 'light',
  size = 'md',
  floatDelay = 0,
  reducedMotion = false,
  className = '',
}: AnimatedIcon3DProps) {
  const [tilt, setTilt] = useState<{ rx: number; ry: number } | null>(null);
  const sz = SIZE_MAP[size];
  const palette = THEME_MAP[theme];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 26, ry: nx * 26 });
  };

  const handleMouseLeave = () => {
    setTilt(null);
  };

  return (
    <div
      aria-hidden="true"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`icon3d-scene inline-flex items-center justify-center shrink-0 select-none ${sz.box} ${className}`}
    >
      <div
        className={`icon3d-stage relative w-full h-full ${
          !reducedMotion && !tilt ? 'icon3d-float' : ''
        }`}
        style={
          tilt
            ? {
                transform: `rotateX(${tilt.rx.toFixed(1)}deg) rotateY(${tilt.ry.toFixed(
                  1
                )}deg) translateY(-3px)`,
              }
            : !reducedMotion && floatDelay
              ? { animationDelay: `${floatDelay}s` }
              : undefined
        }
      >
        {/* Back isometric shadow slab */}
        <span
          className={`icon3d-layer-back absolute inset-0 ${sz.radius} ${palette.backPlate}`}
        />

        {/* Mid structural layer */}
        <span
          className={`icon3d-layer-mid absolute inset-0 ${sz.radius} ${palette.midPlate}`}
        />

        {/* Elevated front prism face carrying the semantic icon */}
        <span
          className={`icon3d-layer-front absolute inset-[3px] ${sz.radius} ${palette.accentFace} flex items-center justify-center transition-transform duration-200 ease-peak`}
        >
          <Icon className={`${sz.icon} ${palette.iconColor}`} strokeWidth={1.75} />
          {/* Subtle architectural corner bevel notch */}
          <span
            className={`absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-[2px] opacity-60 ${palette.cornerAccent}`}
          />
        </span>
      </div>
    </div>
  );
}
