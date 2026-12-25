import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Flame } from 'lucide-react';
import { ProductCard } from '@/components/common/ProductCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import type { Product, SpiceLevel } from '@/types/domain';
import { getSpiceLevelMeta } from '@/utils/formatters';

const SPICE_LEVELS: SpiceLevel[] = ['mild', 'medium', 'spicy', 'extra-spicy'];

export function SpiceExperienceSection({
  products,
  onQuickView,
}: {
  products: Product[];
  onQuickView: (product: Product) => void;
}) {
  const [selectedLevel, setSelectedLevel] = useState<SpiceLevel>('spicy');
  const reducedMotion = useReducedMotionPreference();

  const matchingProducts = products
    .filter((p) => p.spiceLevel === selectedLevel)
    .slice(0, 4);
  const meta = getSpiceLevelMeta(selectedLevel);

  return (
    <section
      aria-labelledby="spice-finder-heading"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div id="spice-finder-heading">
        <SectionHeading
          eyebrow="Heat Guide"
          title="Find Your Perfect Spice"
          teluguSubtitle="మీ రుచికి సరిపడే కారం స్థాయిని ఎంచుకోండి"
          description="Explore our catalogue by heat intensity — from gentle comforting nuttiness to unmistakable Andhra chilli fire."
          align="center"
        />
      </div>

      {/* Spice Level Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter products by spice level"
        className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {SPICE_LEVELS.map((level) => {
          const itemMeta = getSpiceLevelMeta(level);
          const isSelected = selectedLevel === level;

          return (
            <button
              key={level}
              role="tab"
              aria-selected={isSelected}
              type="button"
              onClick={() => setSelectedLevel(level)}
              className={`group flex cursor-pointer flex-col items-center rounded-2xl border p-4 text-center transition-all ${
                isSelected
                  ? 'border-chilli-500 bg-chilli-500 text-white shadow-chilli-glow'
                  : 'border-earth-900/12 bg-white text-earth-900 hover:border-chilli-500/45 hover:bg-cream-100'
              }`}
            >
              <div className="mb-1.5 flex items-center gap-0.5" aria-hidden="true">
                {Array.from({ length: 4 }).map((_, index) => (
                  <Flame
                    key={index}
                    className={`h-4 w-4 ${
                      index < itemMeta.chilliCount
                        ? isSelected
                          ? 'fill-turmeric-300 text-turmeric-300'
                          : 'fill-chilli-500 text-chilli-500'
                        : isSelected
                          ? 'text-white/30'
                          : 'text-earth-300'
                    }`}
                  />
                ))}
              </div>
              <span className="font-display text-base font-bold">{itemMeta.label}</span>
              <span
                lang="te"
                className={`font-telugu text-[11px] ${
                  isSelected ? 'text-turmeric-200' : 'text-earth-500'
                }`}
              >
                {itemMeta.teluguLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Level Summary */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-earth-900/10 bg-white px-5 py-3.5">
        <p className="text-sm text-earth-700">
          <strong className="text-chilli-600">{meta.label}:</strong> {meta.description}
        </p>
        <Link
          to={`/shop?spice=${selectedLevel}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-chilli-600 hover:underline"
        >
          <span>View all {meta.label} items</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Animated Product Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedLevel}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: reducedMotion ? 0 : 0.25 }}
          className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {matchingProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
