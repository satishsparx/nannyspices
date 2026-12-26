import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { siteConfig } from '@/data/site-config';
import { useSeoMetadata } from '@/hooks/useSeoMetadata';
import { orderService } from '@/services/order.service';
import { useAppDispatch, useAppSelector } from '@/store';
import { clearCart, selectCartTotals } from '@/store/cartSlice';
import { pushToast } from '@/store/uiSlice';
import type { PaymentMethod } from '@/types/domain';
import { formatPrice } from '@/utils/formatters';
import { buildWhatsAppOrderMessage } from '@/utils/whatsapp';

const checkoutSchema = z.object({
  customerName: z.string().trim().min(2, 'Please enter your full name.'),
  mobile: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number.'),
  email: z.string().trim().email('Enter a valid email address.'),
  houseNumber: z.string().trim().min(1, 'House or flat number is required.'),
  street: z.string().trim().min(2, 'Street name is required.'),
  area: z.string().trim().min(2, 'Area or locality is required.'),
  city: z.string().trim().min(2, 'City is required.'),
  state: z.string().trim().min(2, 'State is required.'),
  pinCode: z
    .string()
    .trim()
    .regex(/^[1-9][0-9]{5}$/, 'Enter a valid 6-digit Indian PIN code.'),
  deliveryInstructions: z.string().trim().max(250).optional(),
  whatsappConsent: z.boolean().optional(),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  useSeoMetadata({
    title: 'Checkout & WhatsApp Orders',
    description: 'Review your Nanny Spices basket and send an order request through WhatsApp.',
    canonicalPath: '/checkout',
  });

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { items, couponCode } = useAppSelector((s) => s.cart);
  const totals = selectCartTotals(items, couponCode);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(siteConfig.payments.whatsappOrderEnabled ? 'whatsapp' : 'cod-demo');
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: '',
      mobile: '',
      email: '',
      houseNumber: '',
      street: '',
      area: '',
      city: '',
      state: 'Andhra Pradesh',
      pinCode: '',
      deliveryInstructions: '',
      whatsappConsent: false,
    },
  });

  const watchedAddress = useWatch({ control });

  const whatsappPreview = useMemo(
    () =>
      buildWhatsAppOrderMessage({
        items,
        subtotal: totals.subtotal,
        deliveryCharge: totals.deliveryCharge,
        discountAmount: totals.discountAmount,
        couponCode: totals.activeCoupon?.code,
        totalAmount: totals.totalAmount,
        address: {
          customerName: watchedAddress.customerName || 'Guest Customer',
          mobile: watchedAddress.mobile || 'Pending',
          email: watchedAddress.email || 'Pending',
          houseNumber: watchedAddress.houseNumber || '—',
          street: watchedAddress.street || '—',
          area: watchedAddress.area || '—',
          city: watchedAddress.city || '—',
          state: watchedAddress.state || '—',
          pinCode: watchedAddress.pinCode || '—',
          deliveryInstructions: watchedAddress.deliveryInstructions,
          whatsappConsent: watchedAddress.whatsappConsent,
        },
      }),
    [items, totals, watchedAddress],
  );

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappPreview.previewText);
      setCopiedMsg(true);
      dispatch(
        pushToast({
          variant: 'info',
          title: 'WhatsApp message copied',
          description: 'You can paste this order summary directly into WhatsApp.',
        }),
      );
      window.setTimeout(() => setCopiedMsg(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const onSubmit = async (data: CheckoutFormValues) => {
    if (paymentMethod === 'online-unavailable') return;
    setIsSubmitting(true);

    const whatsappData =
      paymentMethod === 'whatsapp'
        ? buildWhatsAppOrderMessage({
            items,
            subtotal: totals.subtotal,
            deliveryCharge: totals.deliveryCharge,
            discountAmount: totals.discountAmount,
            couponCode: totals.activeCoupon?.code,
            totalAmount: totals.totalAmount,
            address: data,
          })
        : null;

    if (paymentMethod === 'whatsapp' && whatsappData) {
      if (!whatsappData.hasConfiguredNumber) {
        setIsSubmitting(false);
        return;
      }
      // Keep the basket until the customer has actually sent the message in WhatsApp.
      window.location.assign(whatsappData.whatsappUrl);
      setIsSubmitting(false);
      return;
    }

    const demoOrder = await orderService.createDemoOrder({
      items,
      subtotal: totals.subtotal,
      deliveryCharge: totals.deliveryCharge,
      discountAmount: totals.discountAmount,
      couponCode: totals.activeCoupon?.code,
      totalAmount: totals.totalAmount,
      paymentMethod,
      address: data,
      whatsappMessage: whatsappData?.previewText,
    });

    dispatch(clearCart());
    setIsSubmitting(false);
    navigate(`/order-confirmation/${demoOrder.orderId}`);
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <Breadcrumbs items={[{ label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />
        <EmptyState
          icon={<ShoppingBag className="h-6 w-6" aria-hidden="true" />}
          title="No items in cart for checkout"
          description="Add spices, podis, pickles, or vadiyalu to your basket before previewing checkout or WhatsApp ordering."
          action={
            <Link to="/shop">
              <Button variant="primary">Explore Collection</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumbs items={[{ label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />

      <div className="mb-8 rounded-3xl border border-turmeric-400/40 bg-turmeric-50 p-4 sm:p-5">
        <div className="flex items-start gap-3 text-sm text-earth-900">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-turmeric-700" aria-hidden="true" />
          <div>
            <p className="font-bold">{paymentMethod === 'whatsapp' ? 'Order through WhatsApp' : 'Cash on Delivery Preview'}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-earth-700">
              {paymentMethod === 'whatsapp' ? 'Review your details and open WhatsApp to send your order request to Nanny Spices. Your order is confirmed once the business replies. No payment is collected here.' : 'Cash on Delivery is a local demo preview and does not submit an order.'}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-8 lg:grid-cols-12">
        {/* Left: Delivery Details & Payment Mode */}
        <div className="space-y-6 lg:col-span-7">
          <section className="rounded-3xl border border-earth-900/12 bg-white p-6 shadow-warm-xs">
            <h1 className="font-display text-2xl font-bold text-earth-900">
              Delivery Information
            </h1>
            <p className="mt-1 text-xs text-earth-500">
              Enter your delivery address and PIN code. Available locations include{' '}
              {siteConfig.delivery.availableLocations.slice(0, 4).join(', ')} and configurable PIN codes.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="customerName" className="mb-1.5 block text-xs font-bold text-earth-800">
                  Full Name *
                </label>
                <input
                  id="customerName"
                  type="text"
                  {...register('customerName')}
                  placeholder="Enter recipient full name"
                  className="h-11 w-full rounded-xl border border-earth-900/20 bg-cream-100/60 px-3.5 text-sm text-earth-900 focus:border-chilli-500 focus:outline-none"
                />
                {errors.customerName && (
                  <p className="mt-1 text-xs text-chilli-600" role="alert">
                    {errors.customerName.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="mobile" className="mb-1.5 block text-xs font-bold text-earth-800">
                  Mobile Number *
                </label>
                <input
                  id="mobile"
                  type="tel"
                  inputMode="numeric"
                  {...register('mobile')}
                  placeholder="10-digit mobile number"
                  className="h-11 w-full rounded-xl border border-earth-900/20 bg-cream-100/60 px-3.5 text-sm text-earth-900 focus:border-chilli-500 focus:outline-none"
                />
                {errors.mobile && (
                  <p className="mt-1 text-xs text-chilli-600" role="alert">
                    {errors.mobile.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-bold text-earth-800">
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  {...register('email')}
                  placeholder="you@example.com"
                  className="h-11 w-full rounded-xl border border-earth-900/20 bg-cream-100/60 px-3.5 text-sm text-earth-900 focus:border-chilli-500 focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-chilli-600" role="alert">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="houseNumber" className="mb-1.5 block text-xs font-bold text-earth-800">
                  House / Flat No. *
                </label>
                <input
                  id="houseNumber"
                  type="text"
                  {...register('houseNumber')}
                  placeholder="e.g. Flat 204, Sri Nilayam"
                  className="h-11 w-full rounded-xl border border-earth-900/20 bg-cream-100/60 px-3.5 text-sm text-earth-900 focus:border-chilli-500 focus:outline-none"
                />
                {errors.houseNumber && (
                  <p className="mt-1 text-xs text-chilli-600" role="alert">
                    {errors.houseNumber.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="street" className="mb-1.5 block text-xs font-bold text-earth-800">
                  Street / Road *
                </label>
                <input
                  id="street"
                  type="text"
                  {...register('street')}
                  placeholder="Street or landmark"
                  className="h-11 w-full rounded-xl border border-earth-900/20 bg-cream-100/60 px-3.5 text-sm text-earth-900 focus:border-chilli-500 focus:outline-none"
                />
                {errors.street && (
                  <p className="mt-1 text-xs text-chilli-600" role="alert">
                    {errors.street.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="area" className="mb-1.5 block text-xs font-bold text-earth-800">
                  Area / Locality *
                </label>
                <input
                  id="area"
                  type="text"
                  {...register('area')}
                  placeholder="Colony or neighbourhood"
                  className="h-11 w-full rounded-xl border border-earth-900/20 bg-cream-100/60 px-3.5 text-sm text-earth-900 focus:border-chilli-500 focus:outline-none"
                />
                {errors.area && (
                  <p className="mt-1 text-xs text-chilli-600" role="alert">
                    {errors.area.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="city" className="mb-1.5 block text-xs font-bold text-earth-800">
                  City *
                </label>
                <input
                  id="city"
                  type="text"
                  {...register('city')}
                  placeholder="e.g. Vijayawada / Hyderabad"
                  className="h-11 w-full rounded-xl border border-earth-900/20 bg-cream-100/60 px-3.5 text-sm text-earth-900 focus:border-chilli-500 focus:outline-none"
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-chilli-600" role="alert">
                    {errors.city.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="state" className="mb-1.5 block text-xs font-bold text-earth-800">
                  State *
                </label>
                <input
                  id="state"
                  type="text"
                  {...register('state')}
                  className="h-11 w-full rounded-xl border border-earth-900/20 bg-cream-100/60 px-3.5 text-sm text-earth-900 focus:border-chilli-500 focus:outline-none"
                />
                {errors.state && (
                  <p className="mt-1 text-xs text-chilli-600" role="alert">
                    {errors.state.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="pinCode" className="mb-1.5 block text-xs font-bold text-earth-800">
                  PIN Code *
                </label>
                <input
                  id="pinCode"
                  type="text"
                  inputMode="numeric"
                  {...register('pinCode')}
                  placeholder="6-digit PIN code"
                  className="h-11 w-full rounded-xl border border-earth-900/20 bg-cream-100/60 px-3.5 text-sm text-earth-900 focus:border-chilli-500 focus:outline-none"
                />
                {errors.pinCode && (
                  <p className="mt-1 text-xs text-chilli-600" role="alert">
                    {errors.pinCode.message}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="deliveryInstructions"
                  className="mb-1.5 block text-xs font-bold text-earth-800"
                >
                  Delivery Instructions (Optional)
                </label>
                <textarea
                  id="deliveryInstructions"
                  rows={2}
                  {...register('deliveryInstructions')}
                  placeholder="Gate directions, preferred delivery window, or gift note..."
                  className="w-full rounded-xl border border-earth-900/20 bg-cream-100/60 p-3 text-sm text-earth-900 focus:border-chilli-500 focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Payment Options */}
          <section className="rounded-3xl border border-earth-900/12 bg-white p-6 shadow-warm-xs">
            <h2 className="font-display text-2xl font-bold text-earth-900">
              Order & Payment Method
            </h2>
            <div className="mt-4 space-y-3" role="radiogroup" aria-label="Select payment method">
              {/* Cash on Delivery — Demo Mode */}
              <label
                className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                  paymentMethod === 'cod-demo'
                    ? 'border-chilli-500 bg-chilli-50/40'
                    : 'border-earth-900/15 hover:border-earth-900/30'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'cod-demo'}
                  onChange={() => setPaymentMethod('cod-demo')}
                  className="mt-1 h-4 w-4 accent-chilli-500"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-chilli-500" aria-hidden="true" />
                    <span className="text-sm font-bold text-earth-900">
                      Cash on Delivery — Demo Mode
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-earth-600">
                    Generates a local demonstration order summary stored in your browser without processing real payment or shipping.
                  </p>
                </div>
              </label>

              {/* WhatsApp Ordering */}
              <label
                className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                  paymentMethod === 'whatsapp'
                    ? 'border-curry-500 bg-curry-50/60'
                    : 'border-earth-900/15 hover:border-earth-900/30'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'whatsapp'}
                  onChange={() => setPaymentMethod('whatsapp')}
                  className="mt-1 h-4 w-4 accent-curry-500"
                />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <MessageCircle className="h-4 w-4 text-curry-600" aria-hidden="true" />
                    <span className="text-sm font-bold text-earth-900">
                      Order via WhatsApp
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-earth-600">
                    {whatsappPreview.hasConfiguredNumber
                      ? `Opens WhatsApp chat with our configured business number (+${siteConfig.contact.whatsappNumber}).`
                      : 'WhatsApp ordering is unavailable until the store configures its business number.'}
                  </p>
                </div>
              </label>

              {/* Online payment is hidden until the gateway is integrated. */}
              {/*
              <div
                aria-disabled="true"
                className="flex cursor-not-allowed items-start gap-3 rounded-2xl border border-dashed border-earth-900/20 bg-cream-100 p-4 opacity-70"
              >
                <Lock className="mt-1 h-4 w-4 shrink-0 text-earth-500" aria-hidden="true" />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-earth-800">
                      Online Payment (UPI / Cards / NetBanking)
                    </span>
                    <span className="rounded-full bg-earth-900/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-earth-700">
                      Unavailable Until Integration
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-earth-600">
                    {siteConfig.payments.onlinePaymentStatusMessage}
                  </p>
                </div>
              </div>
              */}
            </div>

            {/* WhatsApp Review & Consent Box */}
            {paymentMethod === 'whatsapp' && (
              <div className="mt-5 space-y-3 rounded-2xl border border-curry-500/25 bg-cream-100 p-4">
                <label className="flex cursor-pointer items-start gap-2.5 text-xs text-earth-800">
                  <input
                    type="checkbox"
                    {...register('whatsappConsent')}
                    className="mt-0.5 h-4 w-4 accent-curry-500"
                  />
                  <span>
                    Include my name, contact details and delivery address in the WhatsApp message.
                  </span>
                </label>

                <div className="rounded-xl border border-earth-900/10 bg-white p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-earth-500">
                      Formatted WhatsApp Message Preview
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-chilli-600 hover:underline"
                    >
                      {copiedMsg ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-curry-600" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy text</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="max-h-52 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-earth-700">
                    {whatsappPreview.previewText}
                  </pre>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right: Order Breakdown & Submit */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 space-y-5 rounded-3xl border border-earth-900/12 bg-white p-6 shadow-warm-md">
            <h2 className="font-display text-xl font-bold text-earth-900">
              Basket Summary ({totals.totalCount})
            </h2>

            <ul className="max-h-64 space-y-3 overflow-y-auto pr-1">
              {items.map((item) => (
                <li
                  key={item.cartItemId}
                  className="flex items-center justify-between gap-3 border-b border-earth-900/8 pb-3 text-sm"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.image}
                      alt={item.productName}
                      className="h-12 w-12 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-bold text-earth-900">{item.productName}</p>
                      <p className="text-xs text-earth-500">
                        {item.weight} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-bold text-earth-900">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-earth-600">
                <span>Subtotal</span>
                <span className="font-semibold text-earth-900">
                  {formatPrice(totals.subtotal)}
                </span>
              </div>
              {totals.discountAmount > 0 && (
                <div className="flex justify-between text-curry-600">
                  <span>Coupon ({totals.activeCoupon?.code})</span>
                  <span>−{formatPrice(totals.discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-earth-600">
                <span>Delivery Estimate</span>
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
              type="submit"
              variant={paymentMethod === 'whatsapp' ? 'curry' : 'primary'}
              size="lg"
              fullWidth
              isLoading={isSubmitting}
              disabled={paymentMethod === 'whatsapp' && !whatsappPreview.hasConfiguredNumber}
              rightIcon={
                paymentMethod === 'whatsapp' ? (
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                ) : undefined
              }
            >
              {paymentMethod === 'whatsapp'
                ? 'Continue to WhatsApp'
                : 'Preview Demo Order Confirmation'}
            </Button>

            <p className="text-center text-[11px] text-earth-500">
              WhatsApp opens with your message ready to send. Your basket stays saved here.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
