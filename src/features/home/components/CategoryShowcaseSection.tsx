import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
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
          eyebrow="Explore The Pantry"
          title="Shop by Category"
          teluguSubtitle="ఆంధ్ర వంటగది రుచుల విభాగాలు"
          description="From sun-cured red chillies and aromatic podis to classic veg & non-veg pickles, crisp vadiyalu, and coastal dry seafood."
          actionLabel="View All Products"
          actionTo="/shop"
        />
      </div>

      {/* Mobile Swipeable Carousel */}
      <div className="mt-8 md:hidden">
        <Swiper
          modules={[Pagination]}
          spaceBetween={16}
          slidesPerView={1.18}
          pagination={{ clickable: true }}
          className="pb-10!"
        >
          {categories.map((category) => (
            <SwiperSlide key={category.id}>
              <CategoryCard
                category={category}
                productCount={countMap.get(category.id)}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Desktop Balanced Editorial Grid */}
      <div className="mt-10 hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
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
