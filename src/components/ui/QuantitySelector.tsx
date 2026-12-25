import { Minus, Plus } from 'lucide-react';

export function QuantitySelector({
  quantity,
  maxStock,
  onChange,
  size = 'md',
  label = 'Quantity',
}: {
  quantity: number;
  maxStock: number;
  onChange: (nextQuantity: number) => void;
  size?: 'sm' | 'md';
  label?: string;
}) {
  const height = size === 'sm' ? 'h-8' : 'h-10';
  const btnWidth = size === 'sm' ? 'w-7' : 'w-9';

  return (
    <div
      className={`inline-flex items-center rounded-full border border-earth-900/20 bg-white ${height}`}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(1, quantity - 1))}
        disabled={quantity <= 1}
        aria-label="Decrease quantity"
        className={`flex ${height} ${btnWidth} items-center justify-center rounded-l-full text-earth-800 transition-colors hover:bg-cream-200 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed`}
      >
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <span
        className="min-w-8 px-2 text-center text-sm font-semibold text-earth-900 tabular-nums"
        aria-live="polite"
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(maxStock, quantity + 1))}
        disabled={quantity >= maxStock}
        aria-label="Increase quantity"
        className={`flex ${height} ${btnWidth} items-center justify-center rounded-r-full text-earth-800 transition-colors hover:bg-cream-200 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed`}
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
