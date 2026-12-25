import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  ExternalLink,
  Info,
  MapPin,
  Package,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { siteConfig } from '@/data/site-config';
import { useSeoMetadata } from '@/hooks/useSeoMetadata';
import { orderService } from '@/services/order.service';
import type { DemoOrder } from '@/types/domain';
import { formatPrice } from '@/utils/formatters';

export default function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const [loadedOrderState, setLoadedOrderState] = useState<{
    orderId: string;
    order: DemoOrder | null;
  }>({ orderId: '', order: null });

  useEffect(() => {
    if (!orderId) return;
    let active = true;
    orderService.getDemoOrderById(orderId).then((res) => {
      if (active) setLoadedOrderState({ orderId, order: res });
    });
    return () => {
      active = false;
    };
  }, [orderId]);

  const loaded = !orderId || loadedOrderState.orderId === orderId;
  const order = loadedOrderState.orderId === orderId ? loadedOrderState.order : null;

  useSeoMetadata({
    title: order ? `Demo Order Preview ${order.orderId}` : 'Demo Order Confirmation',
    description: 'Local demo order summary recorded in your browser.',
  });

  if (!loaded) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center text-sm text-earth-600">
        Loading demo order summary...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          icon={<Package className="h-6 w-6" aria-hidden="true" />}
          title="Demo order record not found"
          description="Demo orders are saved locally in your browser's LocalStorage. Start a new basket preview from our collection."
          action={
            <Link to="/shop">
              <Button variant="primary">Browse Products</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const whatsappUrl =
    order.whatsappMessage &&
    (siteConfig.contact.whatsappConfigured
      ? `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(order.whatsappMessage)}`
      : `https://wa.me/?text=${encodeURIComponent(order.whatsappMessage)}`);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs items={[{ label: 'Demo Order Summary' }]} />

      <div className="overflow-hidden rounded-3xl border border-earth-900/12 bg-white shadow-warm-md">
        <div className="border-b border-earth-900/10 bg-curry-50/70 p-6 sm:p-8">
          <div className="flex flex-wrap items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-curry-500 text-white">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <span className="inline-block rounded-full bg-turmeric-400/25 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-earth-900">
                Demo Mode Confirmation · Saved Locally
              </span>
              <h1 className="mt-2 font-display text-2xl font-bold text-earth-900 sm:text-3xl">
                Demo Summary Created ({order.orderId})
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-earth-700">
                This confirmation demonstrates our checkout flow using static JSON and LocalStorage.{' '}
                <strong>No live commercial order has been transmitted and no payment has been processed.</strong>
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div className="grid gap-4 rounded-2xl border border-earth-900/10 bg-cream-100 p-4 sm:grid-cols-2">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-earth-500">
                <MapPin className="h-3.5 w-3.5 text-chilli-500" aria-hidden="true" />
                <span>Entered Delivery Address</span>
              </p>
              <p className="mt-2 text-sm font-bold text-earth-900">
                {order.address.customerName}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-earth-700">
                {order.address.houseNumber}, {order.address.street}, {order.address.area},{' '}
                {order.address.city}, {order.address.state} - {order.address.pinCode}
              </p>
              <p className="mt-1 text-xs text-earth-600">
                Mobile: {order.address.mobile} · {order.address.email}
              </p>
            </div>

            <div>
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-earth-500">
                <Info className="h-3.5 w-3.5 text-chilli-500" aria-hidden="true" />
                <span>Preview Method & Timestamp</span>
              </p>
              <p className="mt-2 text-sm font-bold text-earth-900">
                {order.paymentMethod === 'whatsapp'
                  ? 'WhatsApp Order Enquiry Preview'
                  : 'Cash on Delivery — Demo Mode'}
              </p>
              <p className="mt-1 text-xs text-earth-600">
                Saved at: {new Date(order.createdAt).toLocaleString()}
              </p>
              {order.address.deliveryInstructions && (
                <p className="mt-1 text-xs text-earth-600">
                  Notes: {order.address.deliveryInstructions}
                </p>
              )}
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg font-bold text-earth-900">Items in Demo Summary</h2>
            <ul className="mt-3 divide-y divide-earth-900/10 rounded-2xl border border-earth-900/10">
              {order.items.map((item) => (
                <li
                  key={item.cartItemId}
                  className="flex items-center justify-between gap-4 p-3.5 text-sm"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.productName}
                      className="h-12 w-12 rounded-xl object-cover"
                    />
                    <div>
                      <p className="font-bold text-earth-900">{item.productName}</p>
                      <p className="text-xs text-earth-500">
                        {item.weight} × {item.quantity} ({formatPrice(item.unitPrice)} each)
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text-earth-900">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-1.5 rounded-2xl border border-earth-900/10 bg-cream-100 p-4 text-sm">
            <div className="flex justify-between text-earth-600">
              <span>Subtotal</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            {order.discountAmount > 0 && (
              <div className="flex justify-between text-curry-600">
                <span>Demo Discount {order.couponCode ? `(${order.couponCode})` : ''}</span>
                <span>−{formatPrice(order.discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-earth-600">
              <span>Delivery Estimate</span>
              <span>
                {order.deliveryCharge === 0 ? 'FREE' : formatPrice(order.deliveryCharge)}
              </span>
            </div>
            <div className="flex justify-between border-t border-earth-900/10 pt-2 text-base font-bold text-earth-900">
              <span>Estimated Total</span>
              <span className="text-chilli-600">{formatPrice(order.totalAmount)}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {whatsappUrl && (
              <a href={whatsappUrl} target="_blank" rel="noreferrer">
                <Button
                  variant="curry"
                  rightIcon={<ExternalLink className="h-4 w-4" aria-hidden="true" />}
                >
                  Re-open WhatsApp Message
                </Button>
              </a>
            )}
            <Link to="/shop">
              <Button variant="primary">Continue Browsing Spices</Button>
            </Link>
            <Link to="/">
              <Button variant="outline">Back to Home</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
