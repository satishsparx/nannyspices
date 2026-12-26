import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Category } from '@/types/domain';

export function CategoryCard({
  category,
  productCount,
}: {
  category: Category;
  productCount?: number;
}) {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-earth-900/12 bg-white shadow-warm-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-warm-md"
    >
      <div className="relative aspect-square sm:aspect-[4/3] overflow-hidden bg-cream-300">
        <img
          src={category.image}
          alt={category.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-earth-950/75 via-earth-950/15 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-4 flex items-end justify-between gap-2 text-cream-100">
          <div>
            <span lang="te" className="font-telugu block text-sm text-turmeric-300">
              {category.teluguName}
            </span>
            <h3 className="font-display text-base sm:text-xl font-bold leading-snug text-white">
              {category.name}
            </h3>
          </div>
          <span className="hidden h-9 w-9 shrink-0 sm:flex items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition-colors group-hover:bg-chilli-500">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-3 sm:p-5">
        <p className="line-clamp-2 text-sm leading-relaxed text-earth-600 sm:text-sm">
          {category.tagline}
        </p>
        <div className="mt-3 flex items-center justify-between border-t border-earth-900/8 pt-3 text-xs font-semibold text-chilli-600">
          <span>
            {typeof productCount === 'number'
              ? `${productCount} varieties`
              : `${category.subcategories.length} collections`}
          </span>
          <span className="transition-transform group-hover:translate-x-0.5">Explore</span>
        </div>
      </div>
    </Link>
  );
}
