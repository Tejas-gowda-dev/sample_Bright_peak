interface BrightPeakLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Concept A — The Ascending Peak Prism with integrated upward growth arrow.
 * Geometric twin-facet mountain peak combined with a precision upward growth vector,
 * symbolizing websites that build trust and performance marketing rising together.
 */
export function BrightPeakLogo({
  variant = 'dark',
  compact = false,
  className = '',
}: BrightPeakLogoProps) {
  const wordmarkColor = variant === 'light' ? 'text-[#F2F8F6]' : 'text-[#011E25]';
  const peakBaseFill = variant === 'light' ? '#F2F8F6' : '#011E25';
  const arrowStroke = variant === 'light' ? '#F2F8F6' : '#011E25';

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap shrink-0 transition-[gap] duration-300 ease-peak ${
        compact ? 'gap-0' : 'gap-2.5'
      } ${className}`}
    >
      <svg
        width="30"
        height="26"
        viewBox="0 0 38 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Left illuminated prism peak */}
        <path d="M2 28L14.8 4.5L23.6 20.4L18.8 28H2Z" fill="#02998D" />
        {/* Inner shadow prism facet */}
        <path
          d="M14.8 4.5L23.6 20.4L18.8 28H11.4L14.8 4.5Z"
          fill={peakBaseFill}
          fillOpacity="0.22"
        />
        {/* Secondary ascending peak */}
        <path d="M18.8 28L26.8 14.2L35.5 28H18.8Z" fill="#38D3C4" fillOpacity="0.85" />
        {/* Summit crown facet */}
        <path d="M14.8 4.5L19.4 12.6L14.8 10.2L10.2 12.6L14.8 4.5Z" fill={peakBaseFill} />
        {/* Integrated upward growth arrow vector */}
        <path
          d="M17.5 21.5L32.5 8.5M32.5 8.5H24.8M32.5 8.5V16.2"
          stroke={arrowStroke}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`font-[Sora] text-[1.0625rem] font-semibold tracking-normal leading-none overflow-hidden transition-all duration-300 ease-peak ${wordmarkColor} ${
          compact ? 'max-w-0 opacity-0 -translate-x-1' : 'max-w-[140px] opacity-100 translate-x-0'
        }`}
      >
        BrightPeak
      </span>
    </span>
  );
}
