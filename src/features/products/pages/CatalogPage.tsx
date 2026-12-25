import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  LayoutGrid,
  List,
  SearchX,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ProductCard } from '@/components/common/ProductCard';
import { QuickViewModal } from '@/components/common/QuickViewModal';
import { SearchBar } from '@/components/common/SearchBar';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProductCardSkeleton } from '@/components/ui/Skeleton';
import {
  FilterPanel,
  type CatalogFilterState,
} from '@/features/products/components/FilterPanel';
import { useSeoMetadata } from '@/hooks/useSeoMetadata';
import { productService } from '@/services/product.service';
import type { Category, DietaryType, Product, SpiceLevel } from '@/types/domain';
import { formatPrice, getSpiceLevelMeta } from '@/utils/formatters';

const PAGE_SIZE = 12;

export default function CatalogPage({ mode = 'shop' }: { mode?: 'shop' | 'category' | 'search' }) {
  const { slug: routeCategorySlug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const priceBounds = useMemo(() => productService.getPriceBounds(), []);
  const availableWeights = useMemo(() => productService.getAllAvailableWeights(), []);

  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [queryResult, setQueryResult] = useState<{
    key: string;
    items: Product[];
    total: number;
    totalPages: number;
  }>({ key: '', items: [], total: 0, totalPages: 1 });
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Derive URL-based filter state
  const currentSearch = searchParams.get('q') ?? '';
  const currentSort =
    (searchParams.get('sort') as 'featured' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc') ??
    'featured';
  const currentView = searchParams.get('view') === 'list' ? 'list' : 'grid';
  const currentPage = Math.max(1, Number(searchParams.get('page') ?? '1') || 1);

  const filterState: CatalogFilterState = useMemo(() => {
    const urlCat = routeCategorySlug ?? searchParams.get('cat') ?? 'all';
    const urlSub = searchParams.get('sub') ?? 'all';
    const urlVeg = (searchParams.get('veg') as DietaryType | 'all') ?? 'all';
    const urlSpice = (searchParams.get('spice') ?? '')
      .split(',')
      .filter(Boolean) as SpiceLevel[];
    const urlWeights = (searchParams.get('weights') ?? '').split(',').filter(Boolean);
    const urlMaxPrice = Number(searchParams.get('maxPrice') ?? priceBounds.max) || priceBounds.max;
    const urlInStock = searchParams.get('stock') === '1';

    return {
      categoryId: urlCat,
      subcategoryId: urlSub,
      dietaryType: urlVeg === 'veg' || urlVeg === 'non-veg' ? urlVeg : 'all',
      spiceLevels: urlSpice,
      weights: urlWeights,
      maxPrice: Math.min(priceBounds.max, Math.max(priceBounds.min, urlMaxPrice)),
      inStockOnly: urlInStock,
    };
  }, [routeCategorySlug, searchParams, priceBounds]);

  useEffect(() => {
    productService.getCategories().then((cats) => {
      setCategories(cats);
      if (routeCategorySlug) {
        setActiveCategory(cats.find((c) => c.slug === routeCategorySlug) ?? null);
      } else {
        setActiveCategory(null);
      }
    });
  }, [routeCategorySlug]);

  const queryKey = JSON.stringify({
    filterState,
    currentSearch,
    currentSort,
    currentPage,
  });

  useEffect(() => {
    let active = true;
    productService
      .queryProducts(
        {
          categoryId: filterState.categoryId,
          subcategoryId: filterState.subcategoryId,
          dietaryType: filterState.dietaryType,
          spiceLevels: filterState.spiceLevels,
          weights: filterState.weights,
          maxPrice: filterState.maxPrice,
          inStockOnly: filterState.inStockOnly,
          search: currentSearch,
          sortBy: currentSort,
        },
        currentPage,
        PAGE_SIZE,
      )
      .then((res) => {
        if (!active) return;
        setQueryResult({
          key: queryKey,
          items: res.items,
          total: res.total,
          totalPages: res.totalPages,
        });
      });

    return () => {
      active = false;
    };
  }, [queryKey, filterState, currentSearch, currentSort, currentPage]);

  const loading = queryResult.key !== queryKey;
  const products = queryResult.items;
  const totalCount = queryResult.total;
  const totalPages = queryResult.totalPages;

  const updateUrl = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, val]) => {
      if (val === null || val === '' || val === 'all') {
        next.delete(key);
      } else {
        next.set(key, val);
      }
    });
    if (!('page' in updates)) {
      next.delete('page');
    }
    setSearchParams(next, { replace: true });
  };

  const handleFilterChange = (next: CatalogFilterState) => {
    updateUrl({
      cat: routeCategorySlug ? null : next.categoryId,
      sub: next.subcategoryId,
      veg: next.dietaryType,
      spice: next.spiceLevels.join(',') || null,
      weights: next.weights.join(',') || null,
      maxPrice: next.maxPrice < priceBounds.max ? String(next.maxPrice) : null,
      stock: next.inStockOnly ? '1' : null,
    });
  };

  const resetAllFilters = () => {
    const next = new URLSearchParams();
    if (currentView === 'list') next.set('view', 'list');
    setSearchParams(next, { replace: true });
  };

  // Active chips list
  const activeChips: Array<{ label: string; onRemove: () => void }> = [];
  if (!routeCategorySlug && filterState.categoryId !== 'all') {
    const c = categories.find((x) => x.id === filterState.categoryId);
    if (c) {
      activeChips.push({
        label: c.name,
        onRemove: () => updateUrl({ cat: null, sub: null }),
      });
    }
  }
  if (filterState.subcategoryId !== 'all') {
    const subLabel =
      categories
        .flatMap((c) => c.subcategories)
        .find((s) => s.id === filterState.subcategoryId)?.name ?? filterState.subcategoryId;
    activeChips.push({
      label: subLabel,
      onRemove: () => updateUrl({ sub: null }),
    });
  }
  if (filterState.dietaryType !== 'all') {
    activeChips.push({
      label: filterState.dietaryType === 'veg' ? 'Vegetarian' : 'Non-Vegetarian',
      onRemove: () => updateUrl({ veg: null }),
    });
  }
  filterState.spiceLevels.forEach((level) => {
    activeChips.push({
      label: `Spice: ${getSpiceLevelMeta(level).label}`,
      onRemove: () =>
        handleFilterChange({
          ...filterState,
          spiceLevels: filterState.spiceLevels.filter((s) => s !== level),
        }),
    });
  });
  filterState.weights.forEach((w) => {
    activeChips.push({
      label: `Weight: ${w}`,
      onRemove: () =>
        handleFilterChange({
          ...filterState,
          weights: filterState.weights.filter((x) => x !== w),
        }),
    });
  });
  if (filterState.maxPrice < priceBounds.max) {
    activeChips.push({
      label: `Max ${formatPrice(filterState.maxPrice)}`,
      onRemove: () => updateUrl({ maxPrice: null }),
    });
  }
  if (filterState.inStockOnly) {
    activeChips.push({
      label: 'In Stock Only',
      onRemove: () => updateUrl({ stock: null }),
    });
  }
  if (currentSearch.trim()) {
    activeChips.push({
      label: `Search: "${currentSearch.trim()}"`,
      onRemove: () => updateUrl({ q: null }),
    });
  }

  const pageTitle = activeCategory
    ? activeCategory.name
    : mode === 'search'
      ? currentSearch
        ? `Search: ${currentSearch}`
        : 'Search Collection'
      : 'All Andhra Spices, Podis & Pickles';

  const pageDescription = activeCategory
    ? activeCategory.description
    : 'Browse Nanny Spices full collection of traditional Andhra spices, podis, veg & non-veg pickles, vadiyalu, and dried seafood.';

  useSeoMetadata({
    title: pageTitle,
    description: pageDescription,
    canonicalPath: routeCategorySlug ? `/category/${routeCategorySlug}` : '/shop',
    image: activeCategory?.image,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Shop', to: '/shop' },
          ...(activeCategory ? [{ label: activeCategory.name }] : []),
          ...(mode === 'search' ? [{ label: 'Search Results' }] : []),
        ]}
      />

      {/* Header Banner */}
      <div className="overflow-hidden rounded-3xl border border-earth-900/12 bg-white shadow-warm-xs">
        <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {activeCategory && (
              <p lang="te" className="font-telugu text-sm font-medium text-chilli-600">
                {activeCategory.teluguName}
              </p>
            )}
            <h1 className="mt-1 font-display text-3xl font-bold text-earth-900 sm:text-4xl">
              {pageTitle}
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-earth-600">
              {pageDescription}
            </p>
          </div>
          {activeCategory && (
            <div className="overflow-hidden rounded-2xl border border-earth-900/10 lg:col-span-4">
              <img
                src={activeCategory.image}
                alt={activeCategory.imageAlt}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          )}
        </div>
      </div>

      {/* Main Layout */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block" aria-label="Product filters">
          <div className="sticky top-24 rounded-3xl border border-earth-900/10 bg-cream-100 p-5 shadow-warm-xs">
            <FilterPanel
              categories={categories}
              availableWeights={availableWeights}
              priceBounds={priceBounds}
              filters={filterState}
              onChange={handleFilterChange}
              onReset={resetAllFilters}
              hideCategorySelect={Boolean(routeCategorySlug)}
            />
          </div>
        </aside>

        {/* Results Column */}
        <div className="lg:col-span-9">
          {/* Toolbar */}
          <div className="flex flex-col gap-3 rounded-3xl border border-earth-900/10 bg-white p-4 shadow-warm-xs sm:flex-row sm:items-center sm:justify-between">
            <SearchBar
              initialValue={currentSearch}
              onSearch={(q) => updateUrl({ q: q || null })}
              className="flex-1"
            />

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsMobileFilterOpen(true)}
                leftIcon={<SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />}
                className="lg:hidden"
              >
                Filters {activeChips.length > 0 ? `(${activeChips.length})` : ''}
              </Button>

              <label htmlFor="catalog-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="catalog-sort"
                value={currentSort}
                onChange={(e) => updateUrl({ sort: e.target.value })}
                className="h-10 cursor-pointer rounded-full border border-earth-900/15 bg-cream-100 px-3.5 text-xs font-semibold text-earth-800 focus:border-chilli-500 focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
              </select>

              <div className="flex items-center rounded-full border border-earth-900/15 bg-cream-100 p-0.5">
                <button
                  type="button"
                  onClick={() => updateUrl({ view: 'grid' })}
                  aria-label="Grid view"
                  aria-pressed={currentView === 'grid'}
                  className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition ${
                    currentView === 'grid'
                      ? 'bg-chilli-500 text-white'
                      : 'text-earth-700 hover:text-chilli-600'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => updateUrl({ view: 'list' })}
                  aria-label="List view"
                  aria-pressed={currentView === 'list'}
                  className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition ${
                    currentView === 'list'
                      ? 'bg-chilli-500 text-white'
                      : 'text-earth-700 hover:text-chilli-600'
                  }`}
                >
                  <List className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Count & Active Filter Chips */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-medium text-earth-600">
              Showing <strong className="text-earth-900">{products.length}</strong> of{' '}
              <strong className="text-earth-900">{totalCount}</strong> varieties
            </p>
            {activeChips.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {activeChips.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={chip.onRemove}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-chilli-500/30 bg-chilli-50 px-3 py-1 text-xs font-semibold text-chilli-700 hover:bg-chilli-100"
                  >
                    <span>{chip.label}</span>
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="cursor-pointer text-xs font-semibold text-earth-600 underline hover:text-chilli-600"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>

          {/* Product Grid / List */}
          {loading ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <ProductCardSkeleton key={idx} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="mt-6">
              <EmptyState
                icon={<SearchX className="h-6 w-6" aria-hidden="true" />}
                title="No matching varieties found"
                description="Try clearing a filter, broadening your price range, or searching with simpler English or Telugu terms."
                action={
                  <Button variant="primary" onClick={resetAllFilters}>
                    Reset All Filters
                  </Button>
                }
              />
            </div>
          ) : (
            <div
              className={`mt-6 grid gap-5 ${
                currentView === 'list'
                  ? 'grid-cols-1'
                  : 'sm:grid-cols-2 xl:grid-cols-3'
              }`}
            >
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant={currentView}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="mt-10 flex items-center justify-center gap-2"
            >
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage <= 1}
                onClick={() => updateUrl({ page: String(currentPage - 1) })}
              >
                Previous
              </Button>
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => updateUrl({ page: String(pageNum) })}
                    aria-current={pageNum === currentPage ? 'page' : undefined}
                    className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-xs font-bold transition ${
                      pageNum === currentPage
                        ? 'bg-chilli-500 text-white'
                        : 'border border-earth-900/15 bg-white text-earth-800 hover:border-chilli-500'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage >= totalPages}
                onClick={() => updateUrl({ page: String(currentPage + 1) })}
              >
                Next
              </Button>
            </nav>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <Drawer
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        title="Filter Products"
        subtitle={`${totalCount} matching items`}
      >
        <FilterPanel
          categories={categories}
          availableWeights={availableWeights}
          priceBounds={priceBounds}
          filters={filterState}
          onChange={handleFilterChange}
          onReset={resetAllFilters}
          hideCategorySelect={Boolean(routeCategorySlug)}
        />
      </Drawer>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
