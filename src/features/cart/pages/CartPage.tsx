import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { DietaryIndicator } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { QuantitySelector } from '@/components/ui/QuantitySelector';
import { siteConfig } from '@/data/site-config';
import { useSeoMetadata } from '@/hooks/useSeoMetadata';
import { useAppDispatch, useAppSelector } from '@/store';
import {
  applyCouponCode,
  clearCart,
  removeCouponCode,
  removeFromCart,
  selectCartTotals,
  updateQuantity,
} from '@/store/cartSlice';
import { pushToast } from '@/store/uiSlice';
import { formatPrice } from '@/utils/formatters';

export default function CartPage() {
  useSeoMetadata({
    title: 'Shopping Cart',
    description: 'Review your selected Nanny Spices powders, podis, pickles, and vadiyalu.',
    canonicalPath: '/cart',
  });

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { items, couponCode } = useAppSelector((s) => s.cart);
  const totals = selectCartTotals(items, couponCode);
  const [couponInput, setCouponInput] = useState(couponCode ?? '');

  const handleApplyCoupon = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = couponInput.trim().toUpperCase();
    if (!cleaned) return;
    const match = siteConfig.coupons.find(
      (c) => c.isActive && c.code.toUpperCase() === cleaned,
    );
    if (!match) {
      dispatch(
        pushToast({
          variant: 'warning',
          title: 'Coupon not found',
          description: 'Try sample demo codes ANDHRA10 or SPICE50.',
        }),
      );
      return;
    }
    if (totals.subtotal < match.minOrderAmount) {
      dispatch(
        pushToast({
          variant: 'warning',
          title: 'Minimum order not reached',
          description: `${match.code} requires at least ${formatPrice(match.minOrderAmount)}.`,
        }),
      );
      return;
    }
    dispatch(applyCouponCode(match.code));
    dispatch(
      pushToast({
        variant: 'success',
        title: `Coupon ${match.code} applied`,
        description: match.description,
      }),
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumbs items={[{ label: 'Shopping Cart' }]} />

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-earth-900/10 pb-5">
        <div>
          <h1 className="font-display text-3xl font-bold text-earth-900 sm:text-4xl">
            Your Shopping Cart
          </h1>
          <p className="mt-1 text-sm text-earth-600">
            {totals.totalCount} item{totals.totalCount === 1 ? '' : 's'} · Saved locally in your browser
          </p>
        </div>
        {items.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => dispatch(clearCart())}
            leftIcon={<Trash2 className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Clear Cart
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            icon={<ShoppingBag className="h-6 w-6" aria-hidden="true" />}
            title="Your shopping cart is empty"
            description="Discover our authentic Andhra spices, moringa & curry leaf podis, signature pickles, vadiyalu, and dried coastal specialties."
            action={
              <Link to="/shop">
                <Button variant="primary" size="lg">
                  Continue Shopping
                </Button>
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Items Column */}
          <div className="space-y-4 lg:col-span-8">
            <div className="flex items-center gap-2.5 rounded-2xl border border-curry-500/20 bg-curry-50 px-4 py-3 text-xs font-medium text-curry-700">
              <Truck className="h-4 w-4 shrink-0" aria-hidden="true" />
              {totals.qualifiesForFreeDelivery ? (
                <span>
                  Your order qualifies for <strong>FREE sample delivery estimate</strong> (orders above {formatPrice(siteConfig.delivery.freeDeliveryThreshold)}).
                </span>
              ) : (
                <span>
                  Add <strong>{formatPrice(totals.amountForFreeDelivery)}</strong> more to reach the free delivery threshold of {formatPrice(siteConfig.delivery.freeDeliveryThreshold)}.
                </span>
              )}
            </div>

            <ul className="space-y-3.5">
              {items.map((item) => (
                <li
                  key={item.cartItemId}
                  className="flex flex-col gap-4 rounded-3xl border border-earth-900/10 bg-white p-4 shadow-warm-xs sm:flex-row sm:items-center"
                >
                  <Link
                    to={`/products/${item.productSlug}`}
                    className="h-24 w-28 shrink-0 overflow-hidden rounded-2xl bg-cream-200"
                  >
                    <img
                      src={item.image}
                      alt={item.productName}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <DietaryIndicator type={item.dietaryType} />
                      <Link
                        to={`/products/${item.productSlug}`}
                        className="font-display text-lg font-bold text-earth-900 hover:text-chilli-500"
                      >
                        {item.productName}
                      </Link>
                    </div>
                    <p lang="te" className="font-telugu text-xs text-earth-500">
                      {item.teluguName}
                    </p>
                    <p className="mt-1 text-xs text-earth-600">
                      Pack: <strong className="text-earth-900">{item.weight}</strong> · Unit price{' '}
                      {formatPrice(item.unitPrice)} · Stock limit: {item.maxStock}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <QuantitySelector
                      quantity={item.quantity}
                      maxStock={item.maxStock}
                      label={`Quantity for ${item.productName}`}
                      onChange={(nextQty) =>
                        dispatch(
                          updateQuantity({ cartItemId: item.cartItemId, quantity: nextQty }),
                        )
                      }
                    />
                    <div className="min-w-20 text-right">
                      <p className="text-base font-bold text-earth-900">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => dispatch(removeFromCart(item.cartItemId))}
                      aria-label={`Remove ${item.productName}`}
                      className="cursor-pointer rounded-full p-2 text-earth-400 transition hover:bg-chilli-50 hover:text-chilli-600"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-chilli-600 hover:underline"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Summary & Coupons Column */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-5 rounded-3xl border border-earth-900/12 bg-white p-6 shadow-warm-md">
              <h2 className="font-display text-xl font-bold text-earth-900">
                Order Summary (Preview)
              </h2>

              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <label
                  htmlFor="cart-coupon-input"
                  className="text-xs font-bold uppercase tracking-wider text-earth-500"
                >
                  Apply Demo Coupon
                </label>
                <div className="flex gap-2">
                  <input
                    id="cart-coupon-input"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="e.g. ANDHRA10"
                    className="h-10 flex-1 rounded-full border border-earth-900/20 bg-cream-100 px-4 text-xs font-semibold uppercase text-earth-900 placeholder:normal-case focus:border-chilli-500 focus:outline-none"
                  />
                  <Button type="submit" variant="outline" size="sm">
                    Apply
                  </Button>
                </div>

                {/* Configurable Demo Coupon Hints */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {siteConfig.coupons
                    .filter((c) => c.isActive)
                    .map((coupon) => (
                      <button
                        key={coupon.code}
                        type="button"
                        onClick={() => {
                          setCouponInput(coupon.code);
                          if (totals.subtotal >= coupon.minOrderAmount) {
                            dispatch(applyCouponCode(coupon.code));
                          }
                        }}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-cream-200 px-2.5 py-1 text-[11px] font-semibold text-earth-800 hover:bg-turmeric-100"
                      >
                        <Tag className="h-3 w-3 text-chilli-500" aria-hidden="true" />
                        <span>{coupon.code}</span>
                      </button>
                    ))}
                </div>
              </form>

              {totals.activeCoupon && (
                <div className="flex items-center justify-between rounded-2xl border border-curry-500/25 bg-curry-50 px-3.5 py-2 text-xs font-medium text-curry-700">
                  <span>
                    Active: <strong>{totals.activeCoupon.code}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      dispatch(removeCouponCode());
                      setCouponInput('');
                    }}
                    aria-label="Remove coupon"
                    className="cursor-pointer rounded-full p-0.5 hover:bg-curry-100"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}

              <div className="space-y-2.5 border-t border-earth-900/10 pt-4 text-sm">
                <div className="flex justify-between text-earth-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-earth-900">
                    {formatPrice(totals.subtotal)}
                  </span>
                </div>
                {totals.discountAmount > 0 && (
                  <div className="flex justify-between text-curry-600">
                    <span>Demo Coupon Discount</span>
                    <span>−{formatPrice(totals.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-earth-600">
                  <span>Delivery Charge Estimate</span>
                  <span className="font-semibold text-earth-900">
                    {totals.deliveryCharge === 0 ? 'FREE' : formatPrice(totals.deliveryCharge)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-earth-900/10 pt-3 text-base font-bold text-earth-900">
                  <span>Estimated Total</span>
                  <span className="text-xl text-chilli-600">
                    {formatPrice(totals.totalAmount)}
                  </span>
                </div>
              </div>

              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => navigate('/checkout')}
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Proceed to Checkout
              </Button>

              <p className="text-[11px] leading-relaxed text-earth-500">
                {siteConfig.delivery.estimatedDispatchNote}
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
