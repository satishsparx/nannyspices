import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, Truck } from 'lucide-react';
import { DietaryIndicator } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { EmptyState } from '@/components/ui/EmptyState';
import { QuantitySelector } from '@/components/ui/QuantitySelector';
import { siteConfig } from '@/data/site-config';
import { useAppDispatch, useAppSelector } from '@/store';
import {
  closeCartDrawer,
  removeFromCart,
  selectCartTotals,
  updateQuantity,
} from '@/store/cartSlice';
import { formatPrice } from '@/utils/formatters';

export function CartDrawer() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { items, couponCode, isDrawerOpen } = useAppSelector((s) => s.cart);
  const totals = selectCartTotals(items, couponCode);

  const progressPercentage = Math.min(
    100,
    Math.round((totals.subtotal / siteConfig.delivery.freeDeliveryThreshold) * 100),
  );

  return (
    <Drawer
      isOpen={isDrawerOpen}
      onClose={() => dispatch(closeCartDrawer())}
      title={`Your Spice Basket (${totals.totalCount})`}
      subtitle="Stored locally · Sample preview pricing in INR"
      footer={
        items.length > 0 ? (
          <div className="space-y-3">
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-earth-600">
                <span>Subtotal</span>
                <span className="font-semibold text-earth-900">{formatPrice(totals.subtotal)}</span>
              </div>
              {totals.discountAmount > 0 && (
                <div className="flex justify-between text-curry-600">
                  <span>Coupon ({totals.activeCoupon?.code})</span>
                  <span>-{formatPrice(totals.discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-earth-600">
                <span>Delivery estimate</span>
                <span className="font-semibold text-earth-900">
                  {totals.deliveryCharge === 0 ? 'FREE' : formatPrice(totals.deliveryCharge)}
                </span>
              </div>
              <div className="flex justify-between border-t border-earth-900/10 pt-2 text-base font-bold text-earth-900">
                <span>Estimated Total</span>
                <span className="text-chilli-600">{formatPrice(totals.totalAmount)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Button
                variant="outline"
                onClick={() => {
                  dispatch(closeCartDrawer());
                  navigate('/cart');
                }}
              >
                View Cart
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  dispatch(closeCartDrawer());
                  navigate('/checkout');
                }}
              >
                Checkout
              </Button>
            </div>
          </div>
        ) : undefined
      }
    >
      {items.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag className="h-6 w-6" aria-hidden="true" />}
          title="Your basket is empty"
          description="Explore aromatic Andhra spices, homemade podis, pickles, vadiyalu, and coastal dry seafood to fill your basket."
          action={
            <Button
              variant="primary"
              onClick={() => {
                dispatch(closeCartDrawer());
                navigate('/shop');
              }}
            >
              Browse Collection
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          <div className="rounded-2xl border border-earth-900/10 bg-white p-3.5">
            <div className="flex items-center gap-2 text-xs font-medium text-earth-700">
              <Truck className="h-4 w-4 shrink-0 text-curry-500" aria-hidden="true" />
              {totals.qualifiesForFreeDelivery ? (
                <span>
                  Unlocked <strong className="text-curry-600">FREE delivery estimate</strong>!
                </span>
              ) : (
                <span>
                  Add <strong>{formatPrice(totals.amountForFreeDelivery)}</strong> more for free delivery threshold ({formatPrice(siteConfig.delivery.freeDeliveryThreshold)}).
                </span>
              )}
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-cream-300">
              <div
                className="h-full rounded-full bg-curry-500 transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          <ul className="space-y-3">
            {items.map((item) => (
              <li
                key={item.cartItemId}
                className="flex gap-3 rounded-2xl border border-earth-900/10 bg-white p-3 shadow-warm-xs"
              >
                <Link
                  to={`/products/${item.productSlug}`}
                  onClick={() => dispatch(closeCartDrawer())}
                  className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-cream-200"
                >
                  <img
                    src={item.image}
                    alt={item.productName}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <DietaryIndicator type={item.dietaryType} />
                        <Link
                          to={`/products/${item.productSlug}`}
                          onClick={() => dispatch(closeCartDrawer())}
                          className="truncate text-sm font-bold text-earth-900 hover:text-chilli-500"
                        >
                          {item.productName}
                        </Link>
                      </div>
                      <p className="mt-0.5 text-xs text-earth-500">
                        Weight: <strong className="text-earth-700">{item.weight}</strong> ·{' '}
                        {formatPrice(item.unitPrice)} each
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => dispatch(removeFromCart(item.cartItemId))}
                      aria-label={`Remove ${item.productName} from cart`}
                      className="cursor-pointer rounded-full p-1 text-earth-400 transition hover:bg-chilli-50 hover:text-chilli-600"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <QuantitySelector
                      size="sm"
                      quantity={item.quantity}
                      maxStock={item.maxStock}
                      label={`Quantity for ${item.productName}`}
                      onChange={(nextQty) =>
                        dispatch(
                          updateQuantity({ cartItemId: item.cartItemId, quantity: nextQty }),
                        )
                      }
                    />
                    <span className="text-sm font-bold text-earth-900">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Drawer>
  );
}
