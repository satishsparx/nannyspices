import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ProductCard } from '@/components/common/ProductCard';
import { QuickViewModal } from '@/components/common/QuickViewModal';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { useSeoMetadata } from '@/hooks/useSeoMetadata';
import { productService } from '@/services/product.service';
import { useAppDispatch, useAppSelector } from '@/store';
import { clearWishlist } from '@/store/wishlistSlice';
import type { Product } from '@/types/domain';

export default function WishlistPage() {
  useSeoMetadata({
    title: 'Saved Wishlist',
    description: 'View and manage your saved Nanny Spices powders, podis, pickles, and vadiyalu.',
    canonicalPath: '/wishlist',
  });

  const dispatch = useAppDispatch();
  const wishlistIds = useAppSelector((s) => s.wishlist.productIds);
  const [products, setProducts] = useState<Product[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    productService.getProductsByIds(wishlistIds).then(setProducts);
  }, [wishlistIds]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumbs items={[{ label: 'Wishlist' }]} />

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-earth-900/10 pb-5">
        <div>
          <h1 className="font-display text-3xl font-bold text-earth-900 sm:text-4xl">
            Your Saved Wishlist
          </h1>
          <p className="mt-1 text-sm text-earth-600">
            {products.length} item{products.length === 1 ? '' : 's'} saved locally on this device
          </p>
        </div>

        {products.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => dispatch(clearWishlist())}
            leftIcon={<Trash2 className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Clear Wishlist
          </Button>
        )}
      </div>

      {products.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            icon={<Heart className="h-6 w-6" aria-hidden="true" />}
            title="Your wishlist is empty"
            description="Tap the heart icon on any spice, podi, pickle, or dry seafood product to save favorites here for quick ordering."
            action={
              <Link to="/shop">
                <Button variant="primary">Explore Products</Button>
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      )}

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
