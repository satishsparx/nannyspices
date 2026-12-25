import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import {
  Badge,
  DietaryIndicator,
  SpiceLevelBadge,
  StockStatusLabel,
} from '@/components/ui/Badge';
import { PriceDisplay } from '@/components/ui/PriceDisplay';
import { QuantitySelector } from '@/components/ui/QuantitySelector';
import { WeightSelector } from '@/components/ui/WeightSelector';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import { useAppDispatch, useAppSelector } from '@/store';
import { addToCart, buildCartItemId, updateQuantity } from '@/store/cartSlice';
import { pushToast } from '@/store/uiSlice';
import { toggleWishlist } from '@/store/wishlistSlice';
import type { Product, ProductVariant } from '@/types/domain';
import { getDefaultVariant, getVariantStockStatus } from '@/utils/formatters';

export function ProductCard({
  product,
  onQuickView,
  variant = 'grid',
  darkSurface = false,
}: {
  product: Product;
  onQuickView?: (product: Product) => void;
  variant?: 'grid' | 'list';
  darkSurface?: boolean;
}) {
  const dispatch = useAppDispatch();
  const wishlistIds = useAppSelector((s) => s.wishlist.productIds);
  const cartItems = useAppSelector((s) => s.cart.items);
  const reducedMotion = useReducedMotionPreference();

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(() =>
    getDefaultVariant(product),
  );
  const [isHovered, setIsHovered] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const isWishlisted = wishlistIds.includes(product.id);
  const cartItemId = buildCartItemId(product.id, selectedVariant.id);
  const existingCartItem = cartItems.find((item) => item.cartItemId === cartItemId);
  const variantStockStatus = getVariantStockStatus(selectedVariant);
  const isOutOfStock = variantStockStatus === 'out-of-stock';

  const primaryImage = product.images[0];
  const secondaryImage = product.images[1];
  const activeImage =
    isHovered && secondaryImage ? secondaryImage.url : primaryImage?.url ?? '';
  const activeAlt =
    isHovered && secondaryImage ? secondaryImage.alt : primaryImage?.alt ?? product.name;

  const handleAddToCart = () => {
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
          quantity: 1,
          maxStock: selectedVariant.stock,
          image: primaryImage?.url ?? '',
          dietaryType: product.dietaryType,
        },
        openDrawer: false,
      }),
    );
    dispatch(
      pushToast({
        variant: 'success',
        title: 'Added to cart',
        description: `${product.name} (${selectedVariant.weight})`,
      }),
    );
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const handleToggleWishlist = () => {
    dispatch(toggleWishlist(product.id));
    dispatch(
      pushToast({
        variant: 'info',
        title: isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist',
        description: product.name,
      }),
    );
  };

  const isList = variant === 'list';

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative flex overflow-hidden rounded-3xl border transition-all duration-300 ${
        darkSurface
          ? 'border-turmeric-400/20 bg-earth-900/85 text-cream-100 hover:border-turmeric-400/45 shadow-warm-md'
          : 'border-earth-900/10 bg-white text-earth-900 hover:-translate-y-1 hover:shadow-warm-md shadow-warm-xs'
      } ${isList ? 'flex-col sm:flex-row' : 'flex-col'}`}
    >
      {/* Image Container */}
      <div
        className={`relative overflow-hidden bg-cream-300 ${
          isList ? 'aspect-[4/3] sm:w-64 sm:shrink-0' : 'aspect-[4/3] w-full'
        }`}
      >
        <Link to={`/products/${product.slug}`} className="block h-full w-full">
          <img
            src={activeImage}
            alt={activeAlt}
            loading="lazy"
            className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
              isHovered && !secondaryImage && !reducedMotion ? 'scale-105' : 'scale-100'
            }`}
          />
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="pointer-events-auto rounded-md bg-white/90 p-1 shadow-xs backdrop-blur-xs">
            <DietaryIndicator type={product.dietaryType} />
          </span>
          {product.bestseller && <Badge tone="chilli">Bestseller</Badge>}
          {product.newArrival && !product.bestseller && <Badge tone="turmeric">New</Badge>}
          {product.isDemoAddition && <Badge tone="earth">Demo Variety</Badge>}
        </div>

        {/* Top Right Actions: Wishlist & Quick View */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <motion.button
            type="button"
            whileTap={reducedMotion ? undefined : { scale: 0.85 }}
            onClick={handleToggleWishlist}
            aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            aria-pressed={isWishlisted}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border shadow-xs backdrop-blur-xs transition-colors ${
              isWishlisted
                ? 'border-chilli-500 bg-chilli-500 text-white'
                : 'border-white/50 bg-white/90 text-earth-800 hover:bg-white hover:text-chilli-500'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
          </motion.button>

          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              aria-label={`Quick view ${product.name}`}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/50 bg-white/90 text-earth-800 shadow-xs backdrop-blur-xs transition-all hover:bg-white hover:text-chilli-500"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Bottom Spice Indicator */}
        <div className="pointer-events-none absolute bottom-3 left-3">
          <SpiceLevelBadge level={product.spiceLevel} darkSurface />
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span
              lang="te"
              className={`font-telugu text-xs font-medium ${
                darkSurface ? 'text-turmeric-300' : 'text-chilli-600'
              }`}
            >
              {product.teluguName}
            </span>
            <span
              className={`inline-flex items-center gap-1 text-xs font-medium ${
                darkSurface ? 'text-cream-200/85' : 'text-earth-600'
              }`}
              title={
                product.reviewsVerified
                  ? 'Verified customer rating'
                  : 'Sample preview rating'
              }
            >
              <Star className="h-3.5 w-3.5 fill-turmeric-400 text-turmeric-400" aria-hidden="true" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="opacity-65">({product.reviewCount})</span>
            </span>
          </div>

          <Link to={`/products/${product.slug}`} className="mt-1 block">
            <h3
              className={`font-display text-lg font-bold leading-snug transition-colors sm:text-xl ${
                darkSurface
                  ? 'text-white group-hover:text-turmeric-300'
                  : 'text-earth-900 group-hover:text-chilli-500'
              }`}
            >
              {product.name}
            </h3>
          </Link>

          <p
            className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${
              darkSurface ? 'text-cream-200/75' : 'text-earth-600'
            }`}
          >
            {product.shortDescription}
          </p>

          <div className="mt-3.5">
            <WeightSelector
              variants={product.variants}
              selectedVariantId={selectedVariant.id}
              onSelect={setSelectedVariant}
              compact
              darkSurface={darkSurface}
            />
          </div>
        </div>

        <div
          className={`mt-4 flex flex-wrap items-end justify-between gap-3 border-t pt-3.5 ${
            darkSurface ? 'border-cream-200/10' : 'border-earth-900/10'
          }`}
        >
          <div>
            <PriceDisplay
              price={selectedVariant.price}
              originalPrice={selectedVariant.originalPrice}
              size="sm"
              darkSurface={darkSurface}
            />
            {!darkSurface && (
              <div className="mt-1">
                <StockStatusLabel
                  status={variantStockStatus}
                  stockCount={selectedVariant.stock}
                />
              </div>
            )}
          </div>

          {existingCartItem ? (
            <QuantitySelector
              quantity={existingCartItem.quantity}
              maxStock={selectedVariant.stock}
              size="sm"
              label={`Quantity for ${product.name}`}
              onChange={(nextQty) =>
                dispatch(updateQuantity({ cartItemId, quantity: nextQty }))
              }
            />
          ) : (
            <motion.button
              type="button"
              disabled={isOutOfStock}
              whileTap={reducedMotion ? undefined : { scale: 0.96 }}
              onClick={handleAddToCart}
              className={`inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-45 ${
                justAdded
                  ? 'bg-curry-500 text-white'
                  : darkSurface
                    ? 'bg-turmeric-400 text-earth-950 hover:bg-turmeric-300'
                    : 'bg-chilli-500 text-white hover:bg-chilli-600 shadow-xs'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isOutOfStock ? 'Unavailable' : 'Add to Cart'}</span>
                </>
              )}
            </motion.button>
          )}
        </div>
      </div>
    </article>
  );
}
