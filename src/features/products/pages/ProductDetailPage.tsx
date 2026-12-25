import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Check,
  Heart,
  Share2,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ProductCard } from '@/components/common/ProductCard';
import { ProductGallery } from '@/components/common/ProductGallery';
import { QuickViewModal } from '@/components/common/QuickViewModal';
import { Accordion, type AccordionItemData } from '@/components/ui/Accordion';
import {
  Badge,
  DietaryIndicator,
  SpiceLevelBadge,
  StockStatusLabel,
} from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { PriceDisplay } from '@/components/ui/PriceDisplay';
import { QuantitySelector } from '@/components/ui/QuantitySelector';
import { Skeleton } from '@/components/ui/Skeleton';
import { WeightSelector } from '@/components/ui/WeightSelector';
import { useSeoMetadata } from '@/hooks/useSeoMetadata';
import { productService } from '@/services/product.service';
import { useAppDispatch, useAppSelector } from '@/store';
import { addToCart } from '@/store/cartSlice';
import { recordProductView } from '@/store/recentlyViewedSlice';
import { pushToast } from '@/store/uiSlice';
import { toggleWishlist } from '@/store/wishlistSlice';
import type { Category, Product, ProductVariant } from '@/types/domain';
import {
  formatPrice,
  getDefaultVariant,
  getVariantStockStatus,
} from '@/utils/formatters';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const wishlistIds = useAppSelector((s) => s.wishlist.productIds);
  const recentlyViewedIds = useAppSelector((s) => s.recentlyViewed.productIds);

  const [loadedState, setLoadedState] = useState<{
    slug: string;
    product: Product | null;
    category: Category | null;
    relatedProducts: Product[];
  }>({ slug: '', product: null, category: null, relatedProducts: [] });
  const [recentProducts, setRecentProducts] = useState<Product[]>([]);
  const [selectedVariantOverride, setSelectedVariantOverride] = useState<{
    productId: string;
    variant: ProductVariant;
  } | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [sharedCopied, setSharedCopied] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    productService.getProductBySlug(slug).then(async (found) => {
      if (!active) return;
      if (!found) {
        setLoadedState({ slug, product: null, category: null, relatedProducts: [] });
        return;
      }

      dispatch(recordProductView(found.id));
      const [cats, related] = await Promise.all([
        productService.getCategories(),
        productService.getRelatedProducts(found.id),
      ]);
      if (!active) return;

      setLoadedState({
        slug,
        product: found,
        category: cats.find((c) => c.id === found.categoryId) ?? null,
        relatedProducts: related,
      });
    });

    return () => {
      active = false;
    };
  }, [slug, dispatch]);

  const loading = Boolean(slug) && loadedState.slug !== slug;
  const product = loadedState.slug === slug ? loadedState.product : null;
  const category = loadedState.slug === slug ? loadedState.category : null;
  const relatedProducts = loadedState.slug === slug ? loadedState.relatedProducts : [];
  const selectedVariant =
    product && selectedVariantOverride?.productId === product.id
      ? selectedVariantOverride.variant
      : product
        ? getDefaultVariant(product)
        : null;

  useEffect(() => {
    if (!product) return;
    let active = true;
    const otherIds = recentlyViewedIds.filter((id) => id !== product.id).slice(0, 4);
    productService.getProductsByIds(otherIds).then((items) => {
      if (active) setRecentProducts(items);
    });
    return () => {
      active = false;
    };
  }, [recentlyViewedIds, product]);

  useSeoMetadata({
    title: product ? `${product.name} (${product.teluguName})` : 'Product Details',
    description: product?.shortDescription ?? 'Explore Nanny Spices product details.',
    canonicalPath: product ? `/products/${product.slug}` : undefined,
    image: product?.images[0]?.url,
    productSchema: product,
  });

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <Skeleton className="aspect-[4/3] rounded-3xl lg:col-span-6" />
          <div className="space-y-4 lg:col-span-6">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-1/2" />
          </div>
        </div>
      </div>
    );
  }

  if (!product || !selectedVariant) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          icon={<ShieldAlert className="h-6 w-6" aria-hidden="true" />}
          title="Variety not found"
          description="We could not locate that item in our current static catalogue."
          action={
            <Link to="/shop">
              <Button variant="primary">Browse All Products</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const isWishlisted = wishlistIds.includes(product.id);
  const stockStatus = getVariantStockStatus(selectedVariant);
  const isOutOfStock = stockStatus === 'out-of-stock';

  const addCurrentVariantToCart = (openDrawer: boolean) => {
    if (isOutOfStock) return;
    dispatch(
      addToCart({
        item: {
          productId: product.id,
          productSlug: product.slug,
          productName: product.name,
          teluguName: product.teluguName,
          variantId: selectedVariant.id,
          weight: selectedVariant.weight,
          unitPrice: selectedVariant.price,
          originalUnitPrice: selectedVariant.originalPrice,
          quantity,
          maxStock: selectedVariant.stock,
          image: product.images[0]?.url ?? '',
          dietaryType: product.dietaryType,
        },
        openDrawer,
      }),
    );
  };

  const handleAddToCart = () => {
    addCurrentVariantToCart(true);
    dispatch(
      pushToast({
        variant: 'success',
        title: 'Added to basket',
        description: `${product.name} (${selectedVariant.weight}) × ${quantity}`,
      }),
    );
  };

  const handleBuyNow = () => {
    addCurrentVariantToCart(false);
    navigate('/checkout');
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} — Nanny Spices`,
          text: product.shortDescription,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setSharedCopied(true);
      dispatch(
        pushToast({
          variant: 'info',
          title: 'Product link copied',
          description: 'Shareable link copied to your clipboard.',
        }),
      );
      window.setTimeout(() => setSharedCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const accordionItems: AccordionItemData[] = [
    {
      id: 'ingredients',
      title: 'Ingredients & Composition',
      subtitle: product.isProductionVerified
        ? 'Verified kitchen formulation'
        : 'Sample ingredient listing (pending production verification)',
      content: (
        <div className="space-y-2.5">
          <ul className="flex flex-wrap gap-2">
            {product.ingredients.map((ing) => (
              <li
                key={ing}
                className="rounded-full border border-earth-900/12 bg-cream-100 px-3 py-1 text-xs font-medium text-earth-800"
              >
                {ing}
              </li>
            ))}
          </ul>
          <p className="text-xs text-earth-500">{product.ingredientsNote}</p>
        </div>
      ),
    },
    {
      id: 'allergens',
      title: 'Allergen Information',
      content: <p>{product.allergenInfo}</p>,
    },
    {
      id: 'storage',
      title: 'Storage Instructions',
      content: <p>{product.storageInstructions}</p>,
    },
    {
      id: 'shelf-life',
      title: 'Shelf Life',
      subtitle: product.shelfLifeVerified ? 'Verified batch shelf life' : 'Pending lab / kitchen verification',
      content: (
        <div className="space-y-1.5">
          <p>{product.shelfLife}</p>
          {!product.shelfLifeVerified && (
            <p className="text-xs text-earth-500">
              Verified shelf life dates will be printed on product labels and updated here prior to launch.
            </p>
          )}
        </div>
      ),
    },
    {
      id: 'serving',
      title: 'Serving Suggestions',
      content: (
        <ul className="list-disc space-y-1.5 pl-5">
          {product.servingSuggestions.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <div className="pb-24 lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Shop', to: '/shop' },
            ...(category ? [{ label: category.name, to: `/category/${category.slug}` }] : []),
            { label: product.name },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-6">
            <ProductGallery
              images={product.images}
              productName={product.name}
              videoUrl={product.videoUrl}
              videoPoster={product.videoPoster}
            />
          </div>

          {/* Right: Details & Purchase Controls */}
          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <DietaryIndicator type={product.dietaryType} showLabel />
                <SpiceLevelBadge level={product.spiceLevel} />
                {product.bestseller && <Badge tone="chilli">Bestseller</Badge>}
                {product.newArrival && <Badge tone="turmeric">New Arrival</Badge>}
                {product.isDemoAddition && <Badge tone="earth">Demo Variety</Badge>}
              </div>

              <h1 className="font-display text-3xl font-bold leading-tight text-earth-900 sm:text-4xl">
                {product.name}
              </h1>
              <p lang="te" className="font-telugu text-base font-semibold text-chilli-600">
                {product.teluguName}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-earth-600">
                <span className="inline-flex items-center gap-1.5 font-semibold text-earth-900">
                  <Star className="h-4 w-4 fill-turmeric-400 text-turmeric-400" aria-hidden="true" />
                  {product.rating.toFixed(1)} · {product.reviewCount}{' '}
                  {product.reviewsVerified ? 'verified reviews' : 'sample preview ratings'}
                </span>
                <span>SKU: {selectedVariant.sku}</span>
              </div>
            </div>

            <div className="rounded-3xl border border-earth-900/12 bg-white p-5 shadow-warm-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <PriceDisplay
                  price={selectedVariant.price}
                  originalPrice={selectedVariant.originalPrice}
                  size="lg"
                />
                <StockStatusLabel
                  status={stockStatus}
                  stockCount={selectedVariant.stock}
                />
              </div>

              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-earth-500">
                  Select Pack Weight
                </p>
                <WeightSelector
                  variants={product.variants}
                  selectedVariantId={selectedVariant.id}
                  onSelect={(variant) => {
                    setSelectedVariantOverride({ productId: product.id, variant });
                    setQuantity((q) => Math.min(q, Math.max(1, variant.stock)));
                  }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <QuantitySelector
                  quantity={quantity}
                  maxStock={selectedVariant.stock}
                  onChange={setQuantity}
                />

                <Button
                  variant="primary"
                  size="lg"
                  disabled={isOutOfStock}
                  onClick={handleAddToCart}
                  className="flex-1"
                  leftIcon={<ShoppingBag className="h-4 w-4" aria-hidden="true" />}
                >
                  {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                </Button>

                <Button
                  variant="secondary"
                  size="lg"
                  disabled={isOutOfStock}
                  onClick={handleBuyNow}
                  leftIcon={<Zap className="h-4 w-4" aria-hidden="true" />}
                >
                  Buy Now
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-earth-900/10 pt-3.5 text-xs">
                <button
                  type="button"
                  onClick={() => dispatch(toggleWishlist(product.id))}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-earth-700 hover:text-chilli-600"
                >
                  <Heart
                    className={`h-4 w-4 ${isWishlisted ? 'fill-chilli-500 text-chilli-500' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
                </button>

                <span className="text-earth-300">|</span>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-earth-700 hover:text-chilli-600"
                >
                  {sharedCopied ? (
                    <Check className="h-4 w-4 text-curry-600" aria-hidden="true" />
                  ) : (
                    <Share2 className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{sharedCopied ? 'Link Copied' : 'Share Product'}</span>
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm leading-relaxed text-earth-700 sm:text-base">
                {product.detailedDescription}
              </p>
              {!product.isProductionVerified && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-turmeric-400/35 bg-turmeric-50 p-3.5 text-xs text-earth-800">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-turmeric-600" aria-hidden="true" />
                  <p>
                    <strong>Storefront Preview Notice:</strong> Prices, stock counts, sample ratings, and illustrative descriptions shown here are configurable placeholders until Nanny Spices batch details are verified for production.
                  </p>
                </div>
              )}
            </div>

            <Accordion items={accordionItems} defaultOpenId="ingredients" />
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-16 border-t border-earth-900/10 pt-12">
            <h2 id="related-heading" className="font-display text-2xl font-bold text-earth-900 sm:text-3xl">
              Pairs Wonderfully With
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </section>
        )}

        {/* Recently Viewed Products */}
        {recentProducts.length > 0 && (
          <section aria-labelledby="recent-heading" className="mt-14 border-t border-earth-900/10 pt-12">
            <h2 id="recent-heading" className="font-display text-2xl font-bold text-earth-900 sm:text-3xl">
              Recently Viewed
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {recentProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sticky Add-To-Cart Bar on Mobile */}
      <div className="fixed bottom-16 left-0 right-0 z-20 border-t border-earth-900/15 bg-white/95 px-4 py-2.5 shadow-warm-md backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-earth-900">
              {product.name} ({selectedVariant.weight})
            </p>
            <p className="text-sm font-bold text-chilli-600">
              {formatPrice(selectedVariant.price)}
            </p>
          </div>
          <Button
            variant="primary"
            size="sm"
            disabled={isOutOfStock}
            onClick={handleAddToCart}
            leftIcon={<ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            {isOutOfStock ? 'Unavailable' : 'Add to Cart'}
          </Button>
        </div>
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
