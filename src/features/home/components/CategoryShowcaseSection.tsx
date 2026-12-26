import { CategoryCard } from '@/components/common/CategoryCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Category, Product } from '@/types/domain';

export function CategoryShowcaseSection({
  categories,
  products,
}: {
  categories: Category[];
  products: Product[];
}) {
  const countMap = new Map<string, number>();
  products.forEach((p) => {
    countMap.set(p.categoryId, (countMap.get(p.categoryId) ?? 0) + 1);
  });

  return (
    <section
      aria-labelledby="categories-heading"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div id="categories-heading">
        <SectionHeading
          title="Shop by Category"
          teluguSubtitle="ఆంధ్ర వంటగది రుచుల విభాగాలు"
          description="From sun-cured red chillies and aromatic podis to classic veg & non-veg pickles, crisp vadiyalu, and coastal dry seafood."
          actionLabel="View All Products"
          actionTo="/shop"
        />
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {/* Dry Non-Vegetarian Products is temporarily hidden from the homepage. */}
        {categories.filter((category) => category.slug !== 'dry-non-veg').map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            productCount={countMap.get(category.id)}
          />
        ))}
      </div>
    </section>
  );
}
