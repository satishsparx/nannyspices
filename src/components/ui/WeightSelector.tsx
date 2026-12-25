import type { ProductVariant } from '@/types/domain';
import { formatPrice } from '@/utils/formatters';

export function WeightSelector({
  variants,
  selectedVariantId,
  onSelect,
  compact = false,
  darkSurface = false,
}: {
  variants: ProductVariant[];
  selectedVariantId: string;
  onSelect: (variant: ProductVariant) => void;
  compact?: boolean;
  darkSurface?: boolean;
}) {
  return (
    <div
      className="flex flex-wrap gap-1.5"
      role="radiogroup"
      aria-label="Select pack weight"
    >
      {variants.map((variant) => {
        const isSelected = variant.id === selectedVariantId;
        const isOutOfStock = variant.stock <= 0;

        return (
          <button
            key={variant.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={isOutOfStock}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(variant);
            }}
            className={`cursor-pointer rounded-full border transition-all duration-150 font-medium ${
              compact ? 'px-2.5 py-1 text-[11px]' : 'px-3.5 py-1.5 text-xs'
            } ${
              isSelected
                ? darkSurface
                  ? 'border-turmeric-400 bg-turmeric-400 text-earth-950 font-bold shadow-xs'
                  : 'border-chilli-500 bg-chilli-500 text-white font-semibold shadow-xs'
                : darkSurface
                  ? 'border-cream-200/20 bg-earth-900/60 text-cream-200 hover:border-turmeric-400/60'
                  : 'border-earth-900/15 bg-cream-100 text-earth-800 hover:border-chilli-500/60'
            } ${isOutOfStock ? 'opacity-40 line-through cursor-not-allowed' : ''}`}
          >
            <span>{variant.weight}</span>
            {!compact && (
              <span className={`ml-1.5 opacity-80`}>· {formatPrice(variant.price)}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
