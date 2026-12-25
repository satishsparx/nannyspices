import { formatPrice, getDiscountPercentage } from '@/utils/formatters';

export function PriceDisplay({
  price,
  originalPrice,
  size = 'md',
  darkSurface = false,
}: {
  price: number;
  originalPrice?: number;
  size?: 'sm' | 'md' | 'lg';
  darkSurface?: boolean;
}) {
  const discount = getDiscountPercentage(price, originalPrice);

  const mainSize =
    size === 'lg'
      ? 'text-2xl sm:text-3xl font-bold'
      : size === 'sm'
        ? 'text-base font-bold'
        : 'text-lg font-bold';

  return (
    <div className="flex flex-wrap items-baseline gap-2">
      <span className={`${mainSize} ${darkSurface ? 'text-cream-100' : 'text-earth-900'}`}>
        {formatPrice(price)}
      </span>
      {originalPrice && originalPrice > price && (
        <span
          className={`text-xs sm:text-sm line-through ${
            darkSurface ? 'text-cream-400/70' : 'text-earth-400'
          }`}
        >
          {formatPrice(originalPrice)}
        </span>
      )}
      {discount && (
        <span className="rounded-full bg-turmeric-400/20 px-2 py-0.5 text-[11px] font-bold text-chilli-600">
          Save {discount}%
        </span>
      )}
    </div>
  );
}
