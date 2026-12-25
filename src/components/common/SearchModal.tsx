import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { DietaryIndicator } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { productService } from '@/services/product.service';
import { useAppDispatch, useAppSelector } from '@/store';
import { setSearchModalOpen } from '@/store/uiSlice';
import type { Product } from '@/types/domain';
import { formatPrice, getStartingPrice } from '@/utils/formatters';

const SUGGESTED_TERMS = [
  'Mango Avakaya',
  'Karam Podi',
  'Munagaku Podi',
  'Gongura Chicken',
  'Minapa Vadiyalu',
  'Dry Prawns',
];

export function SearchModal() {
  const isOpen = useAppSelector((s) => s.ui.isSearchModalOpen);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    let active = true;
    if (!query.trim()) {
      productService.getFeaturedProducts(4).then((items) => {
        if (active) setResults(items);
      });
    } else {
      productService.searchProducts(query).then((items) => {
        if (active) setResults(items.slice(0, 6));
      });
    }
    return () => {
      active = false;
    };
  }, [query]);

  const close = () => dispatch(setSearchModalOpen(false));

  const goToSearchPage = (searchText: string) => {
    close();
    navigate(`/search?q=${encodeURIComponent(searchText.trim())}`);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={close}
      title="Search Nanny Spices"
      description="Search in English or Telugu (e.g. Avakaya, కారం పొడి, Prawn Pickle)"
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            goToSearchPage(query);
          }}
          className="relative flex items-center gap-2"
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-earth-500"
              aria-hidden="true"
            />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search spices, podis, pickles, vadiyalu or Telugu names..."
              aria-label="Search spices, podis, pickles, vadiyalu or Telugu names"
              className="h-12 w-full rounded-full border border-earth-900/20 bg-white pl-11 pr-4 text-sm text-earth-900 placeholder:text-earth-400 focus:border-chilli-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-12 cursor-pointer rounded-full bg-chilli-500 px-5 text-sm font-semibold text-white transition hover:bg-chilli-600"
          >
            Search
          </button>
        </form>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-earth-500">
            Popular Searches
          </p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="cursor-pointer rounded-full border border-earth-900/15 bg-white px-3 py-1 text-xs font-medium text-earth-700 transition hover:border-chilli-500 hover:text-chilli-600"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2.5 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-earth-500">
              {query.trim() ? `Top matches for "${query.trim()}"` : 'Featured Highlights'}
            </p>
            {query.trim() && (
              <button
                type="button"
                onClick={() => goToSearchPage(query)}
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-chilli-600 hover:underline"
              >
                <span>See all results</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
          </div>

          {results.length === 0 ? (
            <p className="rounded-2xl border border-earth-900/10 bg-white p-6 text-center text-sm text-earth-600">
              No varieties matched "{query}". Try searching "podi", "pickle", "fish", or browse{' '}
              <Link to="/shop" onClick={close} className="font-semibold text-chilli-600 underline">
                All Products
              </Link>
              .
            </p>
          ) : (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {results.map((item) => (
                <Link
                  key={item.id}
                  to={`/products/${item.slug}`}
                  onClick={close}
                  className="flex items-center gap-3 rounded-2xl border border-earth-900/10 bg-white p-2.5 transition hover:border-chilli-500/40 hover:shadow-warm-xs"
                >
                  <img
                    src={item.images[0]?.url}
                    alt={item.name}
                    className="h-14 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <DietaryIndicator type={item.dietaryType} />
                      <span className="truncate text-sm font-bold text-earth-900">
                        {item.name}
                      </span>
                    </div>
                    <p lang="te" className="font-telugu truncate text-[11px] text-earth-500">
                      {item.teluguName}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-chilli-600">
                      From {formatPrice(getStartingPrice(item))}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
