import type { ComboDiscountRule, CouponConfig } from '@/types/domain';

export interface BusinessContactConfig {
  email: string;
  phone: string;
  whatsappNumber: string;
  whatsappConfigured: boolean;
  addressLine: string;
  cityRegion: string;
  workingHours: string;
  fssaiNumber: string | null;
}

export interface SocialLinksConfig {
  instagram: string;
  youtube: string;
  facebook: string;
}

export interface SiteConfig {
  brandName: string;
  teluguBrandName: string;
  tagline: string;
  secondaryTagline: string;
  heroHeading: string;
  heroLabel: string;
  heroSupportingText: string;
  storyHeading: string;
  siteUrl: string;
  currency: {
    code: 'INR';
    symbol: '₹';
    locale: 'en-IN';
  };
  announcements: string[];
  contact: BusinessContactConfig;
  delivery: {
    standardCharge: number;
    freeDeliveryThreshold: number;
    estimatedDispatchNote: string;
    availableLocations: string[];
  };
  coupons: CouponConfig[];
  comboDiscount: ComboDiscountRule;
  payments: {
    codDemoEnabled: boolean;
    whatsappOrderEnabled: boolean;
    onlinePaymentEnabled: boolean;
    onlinePaymentStatusMessage: string;
  };
  features: {
    hasVerifiedTestimonials: boolean;
    showDemoTestimonialsInDev: boolean;
    emitVerifiedProductSchemaOnly: boolean;
    isDemoCatalogueMode: boolean;
  };
  social: SocialLinksConfig;
  brandStoryParagraphs: string[];
}

const rawWhatsapp = (import.meta.env.VITE_WHATSAPP_NUMBER ?? '').replace(/[^\d]/g, '');

export const siteConfig: SiteConfig = {
  brandName: 'Nanny Spices',
  teluguBrandName: 'నానీ స్పైసెస్',
  tagline: 'Traditional Taste. Timeless Love.',
  secondaryTagline: 'From Our Kitchen to Your Heart.',
  heroHeading: 'A Little Spice. A Lot of Love.',
  heroLabel: 'AUTHENTIC ANDHRA FLAVOURS',
  heroSupportingText:
    'Discover traditional flavours inspired by the warmth of home, from aromatic spices to irresistible Andhra-style pickles.',
  storyHeading: 'Inspired by Home. Made for Every Table.',
  siteUrl: import.meta.env.VITE_SITE_URL ?? '',
  currency: {
    code: 'INR',
    symbol: '₹',
    locale: 'en-IN',
  },
  announcements: [
    'Discover the authentic taste of Andhra.',
    'Traditional recipes, unforgettable flavours.',
    'Explore our signature pickle collection.',
    'Demo Storefront Preview — Sample pricing & catalogue configurable in static data.',
  ],
  contact: {
    email: import.meta.env.VITE_CONTACT_EMAIL || 'Configure business email in site-config.ts',
    phone: import.meta.env.VITE_CONTACT_PHONE || 'Business phone number pending configuration',
    whatsappNumber: rawWhatsapp,
    whatsappConfigured: rawWhatsapp.length >= 10,
    addressLine: 'Kitchen & Dispatch Center (Address configurable before launch)',
    cityRegion: import.meta.env.VITE_BUSINESS_LOCATION || 'Andhra Pradesh, India',
    workingHours: 'Monday – Saturday · 9:30 AM – 6:30 PM IST (Configurable)',
    fssaiNumber: import.meta.env.VITE_FSSAI_NUMBER || null,
  },
  delivery: {
    standardCharge: 75,
    freeDeliveryThreshold: 999,
    estimatedDispatchNote:
      'Sample shipping rate shown for storefront preview. Final courier charges and dispatch timelines are configured prior to launch.',
    availableLocations: [
      'Andhra Pradesh',
      'Telangana',
      'Karnataka',
      'Tamil Nadu',
      'Maharashtra',
      'Delhi NCR',
      'Pan-India Serviceable PIN Codes (Configurable)',
    ],
  },
  coupons: [
    {
      code: 'ANDHRA10',
      description: 'Sample Demo Coupon — 10% off orders above ₹799',
      discountType: 'percentage',
      value: 10,
      minOrderAmount: 799,
      isActive: true,
      isDemoCoupon: true,
    },
    {
      code: 'SPICE50',
      description: 'Sample Demo Coupon — ₹50 off orders above ₹499',
      discountType: 'fixed',
      value: 50,
      minOrderAmount: 499,
      isActive: true,
      isDemoCoupon: true,
    },
  ],
  comboDiscount: {
    enabled: true,
    minItems: 3,
    discountPercentage: 8,
    label: 'Demo Bundle Preview: Save 8% when selecting 3 or more items',
  },
  payments: {
    codDemoEnabled: true,
    whatsappOrderEnabled: true,
    onlinePaymentEnabled: false,
    onlinePaymentStatusMessage:
      'Online payments (UPI, Cards & NetBanking) are currently unavailable in this static storefront preview until payment gateway integration is enabled.',
  },
  features: {
    hasVerifiedTestimonials: false,
    showDemoTestimonialsInDev: true,
    emitVerifiedProductSchemaOnly: true,
    isDemoCatalogueMode: true,
  },
  social: {
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    facebook: 'https://facebook.com',
  },
  brandStoryParagraphs: [
    'Rooted in the culinary traditions of Andhra and Telugu kitchens, Nanny Spices celebrates the everyday aromas that turn simple home-cooked rice, steaming idlis, and family meals into lasting memories.',
    'From sun-cured red chillies and fragrant curry leaves to slow-seasoned pickles, crisp sun-dried vadiyalu, and coastal dried seafood staples, every recipe in our catalogue is thoughtfully organized for kitchens near and far.',
    'Note: This brand narrative and the accompanying culinary visuals are configurable editorial placeholders. Verified production methods, sourcing locations, batch records, and registration details can be updated directly from our centralized static configuration.',
  ],
};
