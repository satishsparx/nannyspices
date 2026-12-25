import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingBag, Star } from 'lucide-react';
import {
  Badge,
  DietaryIndicator,
  SpiceLevelBadge,
  StockStatusLabel,
} from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { PriceDisplay } from '@/components/ui/PriceDisplay';
import { QuantitySelector } from '@/components/ui/QuantitySelector';
import { WeightSelector } from '@/components/ui/WeightSelector';
import { useAppDispatch, useAppSelector } from '@/store';
import { addToCart } from '@/store/cartSlice';
import { pushToast } from '@/store/uiSlice';
import { toggleWishlist } from '@/store/wishlistSlice';
import type { Product, ProductVariant } from '@/types/domain';
import { getDefaultVariant, getVariantStockStatus } from '@/utils/formatters';

function QuickViewContent({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const dispatch = useAppDispatch();
  const wishlistIds = useAppSelector((s) => s.wishlist.productIds);

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(() =>
    getDefaultVariant(product),
  );
  const [quantity, setQuantity] = useState(1);

  const isWishlisted = wishlistIds.includes(product.id);
  const stockStatus = getVariantStockStatus(selectedVariant);
  const isOutOfStock = stockStatus === 'out-of-stock';

  const handleAdd = () => {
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
        openDrawer: true,
      }),
    );
    dispatch(
      pushToast({
        variant: 'success',
        title: 'Added to shopping cart',
        description: `${product.name} (${selectedVariant.weight}) × ${quantity}`,
      }),
    );
    onClose();
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-earth-900/10 bg-cream-200">
        <img
          src={product.images[0]?.url}
          alt={product.images[0]?.alt ?? product.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute left-3 top-3 flex gap-1.5">
          <span className="rounded-md bg-white/95 p-1 shadow-xs">
            <DietaryIndicator type={product.dietaryType} />
          </span>
          {product.bestseller && <Badge tone="chilli">Bestseller</Badge>}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <SpiceLevelBadge level={product.spiceLevel} />
            <span className="inline-flex items-center gap-1 text-xs font-medium text-earth-600">
              <Star className="h-3.5 w-3.5 fill-turmeric-400 text-turmeric-400" aria-hidden="true" />
              {product.rating.toFixed(1)} ({product.reviewCount} sample ratings)
            </span>
          </div>

          <p className="text-sm leading-relaxed text-earth-700">{product.shortDescription}</p>

          <div>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-earth-500">
              Select Pack Weight
            </p>
            <WeightSelector
              variants={product.variants}
              selectedVariantId={selectedVariant.id}
              onSelect={(variant) => {
                setSelectedVariant(variant);
                setQuantity((q) => Math.min(q, Math.max(1, variant.stock)));
              }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <PriceDisplay
              price={selectedVariant.price}
              originalPrice={selectedVariant.originalPrice}
              size="md"
            />
            <StockStatusLabel status={stockStatus} stockCount={selectedVariant.stock} />
          </div>
        </div>

        <div className="space-y-3 border-t border-earth-900/10 pt-4">
          <div className="flex items-center gap-3">
            <QuantitySelector
              quantity={quantity}
              maxStock={selectedVariant.stock}
              onChange={setQuantity}
            />
            <Button
              variant="primary"
              fullWidth
              disabled={isOutOfStock}
              onClick={handleAdd}
              leftIcon={<ShoppingBag className="h-4 w-4" aria-hidden="true" />}
            >
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              onClick={() => dispatch(toggleWishlist(product.id))}
            >
              <Heart
                className={`h-4 w-4 ${isWishlisted ? 'fill-chilli-500 text-chilli-500' : ''}`}
                aria-hidden="true"
              />
            </Button>
          </div>

          <Link
            to={`/products/${product.slug}`}
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-chilli-600 hover:underline"
          >
            <span>View full ingredients, storage & details</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function QuickViewModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  return (
    <Modal
      isOpen={Boolean(product)}
      onClose={onClose}
      title={product?.name ?? ''}
      description={product ? `${product.teluguName} · Sample Catalogue Listing` : undefined}
      maxWidthClass="max-w-3xl"
    >
      {product && <QuickViewContent key={product.id} product={product} onClose={onClose} />}
    </Modal>
  );
}
