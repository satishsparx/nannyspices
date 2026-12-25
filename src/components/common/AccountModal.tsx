import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Package, ShoppingBag, User } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { orderService } from '@/services/order.service';
import { useAppSelector } from '@/store';
import type { DemoOrder } from '@/types/domain';
import { formatPrice } from '@/utils/formatters';

export function AccountModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const wishlistCount = useAppSelector((s) => s.wishlist.productIds.length);
  const cartCount = useAppSelector((s) =>
    s.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );
  const [recentOrders, setRecentOrders] = useState<DemoOrder[]>([]);

  useEffect(() => {
    if (!isOpen) return;
    orderService.getRecentDemoOrders().then(setRecentOrders);
  }, [isOpen]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Guest Profile & Demo Orders"
      description="Your saved wishlist, shopping cart, and demo order history stored locally in this browser."
      maxWidthClass="max-w-xl"
    >
      <div className="space-y-6">
        <div className="flex items-center gap-3.5 rounded-2xl border border-earth-900/10 bg-white p-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-chilli-500/10 text-chilli-600">
            <User className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-bold text-earth-900">Guest Shopper (Static Preview)</p>
            <p className="text-xs text-earth-600">
              Accounts & server sign-in activate once the backend is connected. Local preferences remain saved on this device.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Link
            to="/wishlist"
            onClick={onClose}
            className="flex items-center gap-3 rounded-2xl border border-earth-900/10 bg-white p-3.5 transition hover:border-chilli-500/40"
          >
            <Heart className="h-5 w-5 text-chilli-500" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-earth-900">{wishlistCount} Saved</p>
              <p className="text-xs text-earth-500">View Wishlist</p>
            </div>
          </Link>

          <Link
            to="/cart"
            onClick={onClose}
            className="flex items-center gap-3 rounded-2xl border border-earth-900/10 bg-white p-3.5 transition hover:border-chilli-500/40"
          >
            <ShoppingBag className="h-5 w-5 text-curry-500" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-earth-900">{cartCount} In Cart</p>
              <p className="text-xs text-earth-500">Review Cart</p>
            </div>
          </Link>
        </div>

        <div>
          <h3 className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-earth-600">
            <Package className="h-4 w-4 text-chilli-500" aria-hidden="true" />
            <span>Recent Demo Orders (LocalStorage)</span>
          </h3>
          {recentOrders.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-earth-900/15 bg-white/70 p-5 text-center text-xs text-earth-600">
              No demo orders recorded yet on this device. Complete the demo checkout or WhatsApp preview to see saved summaries here.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {recentOrders.slice(0, 5).map((order) => (
                <li
                  key={order.orderId}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-earth-900/10 bg-white p-3.5"
                >
                  <div>
                    <p className="text-xs font-bold text-earth-900">{order.orderId}</p>
                    <p className="text-[11px] text-earth-500">
                      {new Date(order.createdAt).toLocaleString()} · {order.items.length} item(s)
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-chilli-600">
                      {formatPrice(order.totalAmount)}
                    </p>
                    <Link
                      to={`/order-confirmation/${order.orderId}`}
                      onClick={onClose}
                      className="text-[11px] font-semibold text-earth-700 underline hover:text-chilli-500"
                    >
                      View summary
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Modal>
  );
}
