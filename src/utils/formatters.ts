import { siteConfig } from '@/data/site-config';
import type { Product, ProductVariant, SpiceLevel } from '@/types/domain';

const inrFormatter = new Intl.NumberFormat(siteConfig.currency.locale, {
  style: 'currency',
  currency: siteConfig.currency.code,
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number): string {
  return inrFormatter.format(Math.round(amount));
}

export function getStartingPrice(product: Product): number {
  return product.variants.reduce(
    (min, v) => (v.price < min ? v.price : min),
    product.variants[0]?.price ?? 0,
  );
}

export function getMaxPrice(product: Product): number {
  return product.variants.reduce(
    (max, v) => (v.price > max ? v.price : max),
    product.variants[0]?.price ?? 0,
  );
}

export function getDefaultVariant(product: Product): ProductVariant {
  return product.variants.find((v) => v.stock > 0) ?? product.variants[0];
}

export function getVariantStockStatus(variant: ProductVariant): 'in-stock' | 'low-stock' | 'out-of-stock' {
  if (variant.stock <= 0) return 'out-of-stock';
  if (variant.stock <= 8) return 'low-stock';
  return 'in-stock';
}

export function getSpiceLevelMeta(level: SpiceLevel): {
  label: string;
  teluguLabel: string;
  chilliCount: number;
  badgeClasses: string;
  description: string;
} {
  switch (level) {
    case 'mild':
      return {
        label: 'Mild',
        teluguLabel: 'తక్కువ కారం',
        chilliCount: 1,
        badgeClasses: 'bg-curry-50 text-curry-600 border-curry-200',
        description: 'Gentle warmth focused on aroma and natural nuttiness.',
      };
    case 'medium':
      return {
        label: 'Medium',
        teluguLabel: 'మధ్యస్థ కారం',
        chilliCount: 2,
        badgeClasses: 'bg-turmeric-50 text-turmeric-700 border-turmeric-200',
        description: 'Balanced everyday Andhra spice with bright tang and depth.',
      };
    case 'spicy':
      return {
        label: 'Spicy',
        teluguLabel: 'ఘాటు కారం',
        chilliCount: 3,
        badgeClasses: 'bg-chilli-50 text-chilli-600 border-chilli-200',
        description: 'Bold coastal and Guntur heat crafted for true spice lovers.',
      };
    case 'extra-spicy':
      return {
        label: 'Extra Spicy',
        teluguLabel: 'అధిక కారం',
        chilliCount: 4,
        badgeClasses: 'bg-chilli-500 text-white border-chilli-700',
        description: 'Unapologetically fiery Andhra heat with lingering roasted aroma.',
      };
  }
}

export function getDiscountPercentage(price: number, originalPrice?: number): number | null {
  if (!originalPrice || originalPrice <= price) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}
