import { Link } from 'react-router-dom';
import { ArrowRight, Flame } from 'lucide-react';
import { ProductCard } from '@/components/common/ProductCard';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Product } from '@/types/domain';

const FEATURED_NON_VEG_IDS = [
  'chicken-boneless-pickle',
  'gongura-chicken-pickle',
  'mutton-pickle',
  'fish-pickle',
  'royya-pickle',
];

export function NonVegCollectionSection({
  products,
  onQuickView,
}: {
  products: Product[];
  onQuickView: (product: Product) => void;
}) {
  const highlighted = FEATURED_NON_VEG_IDS.map((id) =>
    products.find((p) => p.id === id),
  ).filter((p): p is Product => Boolean(p));

  return (
    <section
      aria-labelledby="non-veg-collection-heading"
      className="pattern-kolam-dark relative overflow-hidden bg-earth-950 py-16 text-cream-100 sm:py-24"
    >
      {/* Subtle Ambient Chilli & Turmeric Glow */}
      <div
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-chilli-500/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-turmeric-400/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="non-veg-collection-heading">
          <SectionHeading
            darkSurface
            eyebrow="Bold & Rich Specialties"
            title="Non-Vegetarian Pickle Collection"
            teluguSubtitle="ఆంధ్ర మాంసాహార నిల్వ పచ్చళ్ళ ప్రత్యేక శ్రేణి"
            description="Slow-cooked boneless chicken, tangy Gongura chicken, aromatic mutton, coastal fish, and plump prawn pickles steeped in vibrant red masala."
            actionLabel="Shop Non-Veg Pickles"
            actionTo="/category/non-veg-pickles"
          />
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlighted.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
              darkSurface
            />
          ))}

          {/* Editorial Promo Tile Completing 6-Slot 3x2 Desktop Grid */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-turmeric-400/30 bg-gradient-to-br from-chilli-800/90 via-earth-900 to-earth-950 p-6 sm:p-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-turmeric-400/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-turmeric-300">
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Coastal & Heritage</span>
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                Craving coastal dry seafood too?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-cream-200/80">
                Pair our non-veg pickles with sun-dried coastal fish, silvery anchovies (nethallu), and graded dry prawns.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/category/non-veg-pickles">
                <Button
                  variant="secondary"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Shop Non-Veg Pickles
                </Button>
              </Link>
              <Link to="/category/dry-non-veg">
                <Button
                  variant="outline"
                  className="!border-cream-200/30 !text-cream-100 hover:!border-turmeric-400 hover:!bg-turmeric-400/15"
                >
                  Explore Dry Seafood
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
