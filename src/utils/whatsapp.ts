import { siteConfig } from '@/data/site-config';
import type { CartItem, CheckoutAddress } from '@/types/domain';
import { formatPrice } from '@/utils/formatters';

export interface WhatsAppMessageResult {
  previewText: string;
  whatsappUrl: string;
  hasConfiguredNumber: boolean;
}

export function buildWhatsAppOrderMessage(params: {
  items: CartItem[];
  subtotal: number;
  deliveryCharge: number;
  discountAmount: number;
  couponCode?: string | null;
  totalAmount: number;
  address: CheckoutAddress;
}): WhatsAppMessageResult {
  const { items, subtotal, deliveryCharge, discountAmount, couponCode, totalAmount, address } = params;

  const lines: string[] = [
    `*${siteConfig.brandName} — Order Request*`,
    '',
    '*Items Selected:*',
  ];

  items.forEach((item, index) => {
    lines.push(
      `${index + 1}. ${item.productName} (${item.weight}) × ${item.quantity} — ${formatPrice(item.unitPrice)} each = ${formatPrice(item.unitPrice * item.quantity)}`,
    );
  });

  lines.push('');
  lines.push(`*Subtotal:* ${formatPrice(subtotal)}`);
  if (discountAmount > 0) {
    lines.push(
      `*Discount${couponCode ? ` (${couponCode})` : ''}:* -${formatPrice(discountAmount)}`,
    );
  }
  lines.push(
    `*Delivery Estimate:* ${deliveryCharge === 0 ? 'FREE' : formatPrice(deliveryCharge)}`,
  );
  lines.push(`*Estimated Total:* ${formatPrice(totalAmount)}`);

  if (address.whatsappConsent) {
    lines.push('');
    lines.push('*Delivery Details (Customer Shared):*');
    lines.push(`Name: ${address.customerName}`);
    lines.push(`Mobile: ${address.mobile}`);
    lines.push(`Email: ${address.email}`);
    lines.push(
      `Address: ${address.houseNumber}, ${address.street}, ${address.area}, ${address.city}, ${address.state} - ${address.pinCode}`,
    );
    if (address.deliveryInstructions?.trim()) {
      lines.push(`Notes: ${address.deliveryInstructions.trim()}`);
    }
  } else {
    lines.push('');
    lines.push('*Delivery Area:* Will share full address directly in WhatsApp chat.');
  }

  lines.push('');
  lines.push('_Sent from the Nanny Spices storefront. Please confirm availability and delivery._');

  const previewText = lines.join('\n');
  const encoded = encodeURIComponent(previewText);
  const hasConfiguredNumber = siteConfig.contact.whatsappConfigured;
  const whatsappUrl = hasConfiguredNumber
    ? `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;

  return {
    previewText,
    whatsappUrl,
    hasConfiguredNumber,
  };
}
