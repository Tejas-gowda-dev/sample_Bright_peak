interface BrightPeakLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Custom geometric BrightPeak mountain mark preserving clean, balanced proportions.
 * Smoothly morphs into its compact emblem when the floating navbar shrinks on scroll.
 */
export function BrightPeakLogo({
  variant = 'dark',
  compact = false,
  className = '',
}: BrightPeakLogoProps) {
  const wordmarkColor = variant === 'light' ? 'text-[#F2F8F6]' : 'text-[#011E25]';
  const peakBaseFill = variant === 'light' ? '#F2F8F6' : '#011E25';

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap shrink-0 transition-[gap] duration-300 ease-peak ${
        compact ? 'gap-0' : 'gap-2.5'
      } ${className}`}
    >
      <svg
        width="28"
        height="24"
        viewBox="0 0 36 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Primary mountain body */}
        <path d="M2 27L15.2 4.5L24.2 19.6L28.6 12.2L34.5 27H2Z" fill="#02998D" />
        {/* Sculpted shadow facet */}
        <path d="M15.2 4.5L24.2 19.6L19.4 27H11.6L15.2 4.5Z" fill={peakBaseFill} fillOpacity="0.22" />
        {/* Illuminated summit crown */}
        <path d="M15.2 4.5L20.1 13L15.2 10.6L10.3 13L15.2 4.5Z" fill={peakBaseFill} />
      </svg>
      <span
        className={`font-[Sora] text-[1.0625rem] font-semibold tracking-[-0.025em] leading-none overflow-hidden transition-all duration-300 ease-peak ${wordmarkColor} ${
          compact ? 'max-w-0 opacity-0 -translate-x-1' : 'max-w-[140px] opacity-100 translate-x-0'
        }`}
      >
        BrightPeak
      </span>
    </span>
  );
}
