import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { Category, DietaryType, SpiceLevel } from '@/types/domain';
import { formatPrice, getSpiceLevelMeta } from '@/utils/formatters';

export interface CatalogFilterState {
  categoryId: string;
  subcategoryId: string;
  dietaryType: DietaryType | 'all';
  spiceLevels: SpiceLevel[];
  weights: string[];
  maxPrice: number;
  inStockOnly: boolean;
}

const SPICE_OPTIONS: SpiceLevel[] = ['mild', 'medium', 'spicy', 'extra-spicy'];

export function FilterPanel({
  categories,
  availableWeights,
  priceBounds,
  filters,
  onChange,
  onReset,
  hideCategorySelect = false,
}: {
  categories: Category[];
  availableWeights: string[];
  priceBounds: { min: number; max: number };
  filters: CatalogFilterState;
  onChange: (next: CatalogFilterState) => void;
  onReset: () => void;
  hideCategorySelect?: boolean;
}) {
  const activeCategory = categories.find((c) => c.id === filters.categoryId) ?? null;

  const toggleSpice = (level: SpiceLevel) => {
    const exists = filters.spiceLevels.includes(level);
    onChange({
      ...filters,
      spiceLevels: exists
        ? filters.spiceLevels.filter((s) => s !== level)
        : [...filters.spiceLevels, level],
    });
  };

  const toggleWeight = (weight: string) => {
    const exists = filters.weights.includes(weight);
    onChange({
      ...filters,
      weights: exists
        ? filters.weights.filter((w) => w !== weight)
        : [...filters.weights, weight],
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-earth-900/10 pb-3">
        <h2 className="font-display text-lg font-bold text-earth-900">Filter Collection</h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-chilli-600 hover:underline"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      {/* Category Filter */}
      {!hideCategorySelect && (
        <div>
          <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-earth-500">
            Category
          </p>
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() =>
                onChange({ ...filters, categoryId: 'all', subcategoryId: 'all' })
              }
              className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition ${
                filters.categoryId === 'all'
                  ? 'bg-chilli-500 text-white'
                  : 'bg-white text-earth-800 hover:bg-cream-200'
              }`}
            >
              <span>All Categories</span>
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  onChange({ ...filters, categoryId: cat.id, subcategoryId: 'all' })
                }
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition ${
                  filters.categoryId === cat.id
                    ? 'bg-chilli-500 text-white'
                    : 'bg-white text-earth-800 hover:bg-cream-200'
                }`}
              >
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Subcategory Filter (when category active) */}
      {activeCategory && activeCategory.subcategories.length > 0 && (
        <div>
          <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-earth-500">
            Subcategory
          </p>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onChange({ ...filters, subcategoryId: 'all' })}
              className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition ${
                filters.subcategoryId === 'all'
                  ? 'border-chilli-500 bg-chilli-500 text-white'
                  : 'border-earth-900/15 bg-white text-earth-700 hover:border-chilli-500'
              }`}
            >
              All
            </button>
            {activeCategory.subcategories.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => onChange({ ...filters, subcategoryId: sub.id })}
                className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  filters.subcategoryId === sub.id
                    ? 'border-chilli-500 bg-chilli-500 text-white'
                    : 'border-earth-900/15 bg-white text-earth-700 hover:border-chilli-500'
                }`}
              >
                {sub.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Dietary Preference */}
      <div>
        <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-earth-500">
          Dietary Preference
        </p>
        <div className="grid grid-cols-3 gap-1.5">
          {(
            [
              { value: 'all', label: 'All' },
              { value: 'veg', label: 'Veg' },
              { value: 'non-veg', label: 'Non-Veg' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange({ ...filters, dietaryType: opt.value })}
              className={`cursor-pointer rounded-xl border py-2 text-xs font-semibold transition ${
                filters.dietaryType === opt.value
                  ? 'border-chilli-500 bg-chilli-500 text-white'
                  : 'border-earth-900/15 bg-white text-earth-800 hover:border-chilli-500'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Spice Level */}
      <div>
        <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-earth-500">
          Spice Level
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {SPICE_OPTIONS.map((level) => {
            const meta = getSpiceLevelMeta(level);
            const active = filters.spiceLevels.includes(level);
            return (
              <button
                key={level}
                type="button"
                aria-pressed={active}
                onClick={() => toggleSpice(level)}
                className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                  active
                    ? 'border-chilli-500 bg-chilli-500 text-white'
                    : 'border-earth-900/15 bg-white text-earth-800 hover:border-chilli-500'
                }`}
              >
                {meta.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Weight Filtering */}
      <div>
        <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-earth-500">
          Pack Weight
        </p>
        <div className="flex flex-wrap gap-1.5">
          {availableWeights.map((weight) => {
            const active = filters.weights.includes(weight);
            return (
              <button
                key={weight}
                type="button"
                aria-pressed={active}
                onClick={() => toggleWeight(weight)}
                className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-chilli-500 bg-chilli-500 text-white'
                    : 'border-earth-900/15 bg-white text-earth-800 hover:border-chilli-500'
                }`}
              >
                {weight}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Slider */}
      <div>
        <div className="mb-2 flex items-center justify-between text-xs">
          <label
            htmlFor="max-price-range"
            className="font-bold uppercase tracking-wider text-earth-500"
          >
            Max Price
          </label>
          <span className="font-bold text-chilli-600">Up to {formatPrice(filters.maxPrice)}</span>
        </div>
        <input
          id="max-price-range"
          type="range"
          min={priceBounds.min}
          max={priceBounds.max}
          step={25}
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="h-2 w-full cursor-pointer accent-chilli-500"
        />
        <div className="mt-1 flex justify-between text-[11px] text-earth-500">
          <span>{formatPrice(priceBounds.min)}</span>
          <span>{formatPrice(priceBounds.max)}</span>
        </div>
      </div>

      {/* Availability Filter */}
      <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-earth-900/10 bg-white px-4 py-3 text-xs font-semibold text-earth-800">
        <span>In Stock Only</span>
        <input
          type="checkbox"
          checked={filters.inStockOnly}
          onChange={(e) => onChange({ ...filters, inStockOnly: e.target.checked })}
          className="h-4 w-4 cursor-pointer accent-chilli-500"
        />
      </label>

      <Button variant="outline" size="sm" fullWidth onClick={onReset}>
        Clear All Filters
      </Button>
    </div>
  );
}
