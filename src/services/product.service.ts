import categoriesRaw from '@/data/categories.json';
import productsRaw from '@/data/products.json';
import type { Category, PaginatedResult, Product, ProductQueryParams } from '@/types/domain';
import { getStartingPrice } from '@/utils/formatters';

const productsData = productsRaw as Product[];
const categoriesData = categoriesRaw as Category[];

// Temporarily excluded from public catalogue discovery.
const hiddenCategoryIds = new Set(['dry-non-veg']);
const hiddenProductIds = new Set(['munagaku-podi', 'karivepaku-podi', 'nuvvulu-podi', 'avisi-podi', 'dosakaya-pickle', 'mirchi-pickle', 'ulli-avakaya', 'cauliflower-pickle', 'minapa-vadiyalu']);
const isCatalogueProduct = (product: Product) =>
  !hiddenCategoryIds.has(product.categoryId) &&
  !hiddenProductIds.has(product.id) &&
  (product.categoryId !== 'vadiyalu' || product.id === 'pesara-vadiyalu');

function normalizeSearch(value: string): string {
  return value.trim().toLowerCase();
}

export const productService = {
  async getCategories(): Promise<Category[]> {
    return categoriesData.filter((category) => !hiddenCategoryIds.has(category.id)).sort((a, b) => a.featuredOrder - b.featuredOrder);
  },

  async getCategoryBySlug(slug: string): Promise<Category | null> {
    return categoriesData.find((c) => !hiddenCategoryIds.has(c.id) && (c.slug === slug || c.id === slug)) ?? null;
  },

  async getAllProducts(params: ProductQueryParams = {}): Promise<Product[]> {
    let filtered = productsData.filter(isCatalogueProduct);

    if (params.categoryId && params.categoryId !== 'all') {
      filtered = filtered.filter((p) => p.categoryId === params.categoryId);
    }

    if (params.subcategoryId && params.subcategoryId !== 'all') {
      filtered = filtered.filter((p) => p.subcategoryId === params.subcategoryId);
    }

    if (params.dietaryType && params.dietaryType !== 'all') {
      filtered = filtered.filter((p) => p.dietaryType === params.dietaryType);
    }

    if (params.spiceLevels && params.spiceLevels.length > 0) {
      filtered = filtered.filter((p) => params.spiceLevels?.includes(p.spiceLevel));
    }

    if (params.weights && params.weights.length > 0) {
      filtered = filtered.filter((p) =>
        p.variants.some((v) => params.weights?.includes(v.weight)),
      );
    }

    if (typeof params.minPrice === 'number') {
      const min = params.minPrice;
      filtered = filtered.filter((p) => p.variants.some((v) => v.price >= min));
    }

    if (typeof params.maxPrice === 'number') {
      const max = params.maxPrice;
      filtered = filtered.filter((p) => p.variants.some((v) => v.price <= max));
    }

    if (params.inStockOnly) {
      filtered = filtered.filter(
        (p) => p.stockStatus !== 'out-of-stock' && p.variants.some((v) => v.stock > 0),
      );
    }

    if (params.featuredOnly) {
      filtered = filtered.filter((p) => p.featured);
    }

    if (params.bestsellerOnly) {
      filtered = filtered.filter((p) => p.bestseller);
    }

    if (params.search && params.search.trim().length > 0) {
      const q = normalizeSearch(params.search);
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.teluguName.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }

    const sortBy = params.sortBy ?? 'featured';
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return getStartingPrice(a) - getStartingPrice(b);
        case 'price-desc':
          return getStartingPrice(b) - getStartingPrice(a);
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'featured':
        default: {
          const scoreA = (a.featured ? 4 : 0) + (a.bestseller ? 2 : 0) + (a.newArrival ? 1 : 0);
          const scoreB = (b.featured ? 4 : 0) + (b.bestseller ? 2 : 0) + (b.newArrival ? 1 : 0);
          if (scoreB !== scoreA) return scoreB - scoreA;
          return a.name.localeCompare(b.name);
        }
      }
    });

    return filtered;
  },

  async queryProducts(
    params: ProductQueryParams,
    page = 1,
    pageSize = 12,
  ): Promise<PaginatedResult<Product>> {
    const all = await this.getAllProducts(params);
    const safePage = Math.max(1, page);
    const total = all.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const boundedPage = Math.min(safePage, totalPages);
    const start = (boundedPage - 1) * pageSize;

    return {
      items: all.slice(start, start + pageSize),
      total,
      page: boundedPage,
      pageSize,
      totalPages,
    };
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    return productsData.find((p) =>
      p.slug === slug && !hiddenProductIds.has(p.id) &&
      (p.categoryId !== 'vadiyalu' || p.id === 'pesara-vadiyalu'),
    ) ?? null;
  },

  async getProductById(id: string): Promise<Product | null> {
    return productsData.find((p) => p.id === id) ?? null;
  },

  async getProductsByIds(ids: string[]): Promise<Product[]> {
    const lookup = new Map(productsData.map((p) => [p.id, p]));
    return ids.map((id) => lookup.get(id)).filter((item): item is Product => Boolean(item && isCatalogueProduct(item)));
  },

  async getProductsByCategory(categorySlug: string): Promise<Product[]> {
    const category = await this.getCategoryBySlug(categorySlug);
    if (!category) return [];
    return this.getAllProducts({ categoryId: category.id });
  },

  async searchProducts(query: string): Promise<Product[]> {
    return this.getAllProducts({ search: query });
  },

  async getRelatedProducts(productId: string): Promise<Product[]> {
    const product = await this.getProductById(productId);
    if (!product) return [];

    const explicit = await this.getProductsByIds(product.relatedProductIds);
    if (explicit.length >= 4) return explicit.slice(0, 4);

    const sameCategory = productsData.filter(
      (p) =>
        isCatalogueProduct(p) &&
        p.categoryId === product.categoryId &&
        p.id !== product.id &&
        !explicit.some((e) => e.id === p.id),
    );
    return [...explicit, ...sameCategory].slice(0, 4);
  },

  async getFeaturedProducts(limit = 8): Promise<Product[]> {
    const featured = await this.getAllProducts({ featuredOnly: true });
    return featured.slice(0, limit);
  },

  async getBestsellers(limit = 10): Promise<Product[]> {
    const best = await this.getAllProducts({ bestsellerOnly: true });
    return best.slice(0, limit);
  },

  getPriceBounds(): { min: number; max: number } {
    const prices = productsData.filter(isCatalogueProduct).flatMap((p) => p.variants.map((v) => v.price));
    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
    };
  },

  getAllAvailableWeights(): string[] {
    const order = ['100g', '250g', '500g', '1kg'];
    const found = new Set(productsData.filter(isCatalogueProduct).flatMap((p) => p.variants.map((v) => v.weight)));
    return order.filter((w) => found.has(w));
  },
};
