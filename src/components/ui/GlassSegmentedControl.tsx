import { useMemo } from 'react';
import { cn } from '../../lib/utils';
import { LiquidNavbar, type LiquidNavItem } from './liquid-glass-navbar';

export interface GlassSegmentItem<T extends string = string> {
  value: T;
  label: string;
  prefix?: string;
}

interface GlassSegmentedControlProps<T extends string = string> {
  items: ReadonlyArray<GlassSegmentItem<T>> | ReadonlyArray<T>;
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
  scrollable?: boolean;
}

/**
 * Waterline liquid-glass segmented tab bar powered by the same WebGL water droplet,
 * droplet-splitting, ripple, and cursor-meniscus engine as LiquidNavbar.
 */
export function GlassSegmentedControl<T extends string = string>({
  items,
  value,
  onChange,
  ariaLabel,
  className,
}: GlassSegmentedControlProps<T>) {
  const normalized: GlassSegmentItem<T>[] = useMemo(
    () =>
      items.map((item) =>
        typeof item === 'string' ? { value: item as T, label: item } : item
      ),
    [items]
  );

  const activeIndex = Math.max(
    0,
    normalized.findIndex((item) => item.value === value)
  );

  const liquidItems: LiquidNavItem[] = useMemo(
    () =>
      normalized.map((item) => ({
        label: item.label,
        prefix: item.prefix,
        fx: 'none',
      })),
    [normalized]
  );

  return (
    <div
      className={cn(
        'max-w-full overflow-x-auto no-scrollbar py-3 -my-3 px-3 -mx-3',
        className
      )}
    >
      <LiquidNavbar
        role="tablist"
        ariaLabel={ariaLabel}
        items={liquidItems}
        active={activeIndex}
        currentIndex={activeIndex}
        tone="light"
        compact={false}
        sound={false}
        onChange={(index) => {
          const picked = normalized[index];
          if (picked) onChange(picked.value);
        }}
      />
    </div>
  );
}
