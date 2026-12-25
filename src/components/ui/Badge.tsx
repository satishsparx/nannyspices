import { Flame } from 'lucide-react';
import type { ReactNode } from 'react';
import type { DietaryType, SpiceLevel, StockStatus } from '@/types/domain';
import { getSpiceLevelMeta } from '@/utils/formatters';

export type BadgeTone = 'chilli' | 'turmeric' | 'curry' | 'earth' | 'cream' | 'dark';

const toneClasses: Record<BadgeTone, string> = {
  chilli: 'bg-chilli-500 text-white border-chilli-600',
  turmeric: 'bg-turmeric-400/20 text-earth-900 border-turmeric-400/50',
  curry: 'bg-curry-50 text-curry-600 border-curry-200',
  earth: 'bg-earth-100 text-earth-800 border-earth-200',
  cream: 'bg-cream-100 text-earth-900 border-earth-900/15',
  dark: 'bg-earth-950 text-cream-200 border-earth-800',
};

export function Badge({
  children,
  tone = 'cream',
  className = '',
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function DietaryIndicator({
  type,
  showLabel = false,
  className = '',
}: {
  type: DietaryType;
  showLabel?: boolean;
  className?: string;
}) {
  const isVeg = type === 'veg';
  return (
    <span
      className={`inline-flex items-center gap-1.5 ${className}`}
      title={isVeg ? 'Vegetarian product' : 'Non-Vegetarian product'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
    >
      <span
        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border-[1.5px] bg-white ${
          isVeg ? 'border-curry-500' : 'border-chilli-500'
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full ${isVeg ? 'bg-curry-500' : 'bg-chilli-500'}`}
        />
      </span>
      {showLabel && (
        <span className="text-xs font-medium text-earth-700">
          {isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
        </span>
      )}
    </span>
  );
}

export function SpiceLevelBadge({
  level,
  compact = false,
  darkSurface = false,
}: {
  level: SpiceLevel;
  compact?: boolean;
  darkSurface?: boolean;
}) {
  const meta = getSpiceLevelMeta(level);

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
        darkSurface
          ? 'border-turmeric-400/35 bg-earth-900/90 text-cream-200'
          : meta.badgeClasses
      }`}
      aria-label={`Spice level: ${meta.label}`}
    >
      <span className="inline-flex items-center" aria-hidden="true">
        {Array.from({ length: 4 }).map((_, index) => (
          <Flame
            key={index}
            className={`h-3 w-3 -ml-0.5 first:ml-0 ${
              index < meta.chilliCount
                ? level === 'extra-spicy' && !darkSurface
                  ? 'fill-white text-white'
                  : 'fill-current opacity-100'
                : 'opacity-25'
            }`}
          />
        ))}
      </span>
      {!compact && <span>{meta.label}</span>}
    </span>
  );
}

export function StockStatusLabel({
  status,
  stockCount,
}: {
  status: StockStatus;
  stockCount?: number;
}) {
  if (status === 'out-of-stock' || stockCount === 0) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-chilli-600">
        <span className="h-1.5 w-1.5 rounded-full bg-chilli-500" />
        Out of Stock
      </span>
    );
  }
  if (status === 'low-stock' || (typeof stockCount === 'number' && stockCount <= 8)) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-turmeric-700">
        <span className="h-1.5 w-1.5 rounded-full bg-turmeric-500" />
        Low Stock {typeof stockCount === 'number' ? `(${stockCount} left · Sample)` : ''}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-curry-600">
      <span className="h-1.5 w-1.5 rounded-full bg-curry-500" />
      In Stock
    </span>
  );
}
