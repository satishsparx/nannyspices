import { useState } from 'react';
import type { Swiper as SwiperType } from 'swiper';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProductCard } from '@/components/common/ProductCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Product } from '@/types/domain';

export function BestsellersSection({
  products,
  onQuickView,
}: {
  products: Product[];
  onQuickView: (product: Product) => void;
}) {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  return (
    <section
      aria-labelledby="bestsellers-heading"
      className="heritage-border-top pattern-kolam bg-cream-100/75 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="bestsellers-heading" className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Most Loved Classics"
            title="Kitchen Bestsellers"
            teluguSubtitle="అందరికీ ఇష్టమైన ప్రత్యేక రుచులు"
            description="Sample showcase of our signature picks across spices, leafy podis, heritage pickles, and crispy vadiyalu."
          />

          <div className="flex items-center gap-2 self-start md:self-end">
            <button
              type="button"
              onClick={() => swiperInstance?.slidePrev()}
              aria-label="Previous bestseller products"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-earth-900/15 bg-white text-earth-900 transition hover:border-chilli-500 hover:bg-chilli-500 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => swiperInstance?.slideNext()}
              aria-label="Next bestseller products"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-earth-900/15 bg-white text-earth-900 transition hover:border-chilli-500 hover:bg-chilli-500 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-9">
          <Swiper
            modules={[Pagination]}
            onSwiper={setSwiperInstance}
            spaceBetween={20}
            slidesPerView={1.15}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            className="pb-12!"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id} className="h-auto">
                <ProductCard product={product} onQuickView={onQuickView} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
