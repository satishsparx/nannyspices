export type SpiceLevel = 'mild' | 'medium' | 'spicy' | 'extra-spicy';

export type DietaryType = 'veg' | 'non-veg';

export type StockStatus = 'in-stock' | 'low-stock' | 'out-of-stock';

export interface ProductVariant {
  id: string;
  weight: string;
  weightGrams: number;
  price: number;
  originalPrice?: number;
  stock: number;
  sku: string;
}

export interface ProductImage {
  url: string;
  alt: string;
  caption?: string;
  isIllustrative: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  teluguName: string;
  categoryId: string;
  subcategoryId: string;
  shortDescription: string;
  detailedDescription: string;
  images: ProductImage[];
  videoUrl?: string;
  videoPoster?: string;
  ingredients: string[];
  ingredientsNote: string;
  allergenInfo: string;
  storageInstructions: string;
  shelfLife: string;
  shelfLifeVerified: boolean;
  spiceLevel: SpiceLevel;
  dietaryType: DietaryType;
  variants: ProductVariant[];
  stockStatus: StockStatus;
  featured: boolean;
  bestseller: boolean;
  newArrival: boolean;
  isDemoAddition?: boolean;
  isProductionVerified: boolean;
  rating: number;
  reviewCount: number;
  reviewsVerified: boolean;
  servingSuggestions: string[];
  relatedProductIds: string[];
  tags: string[];
}

export interface Subcategory {
  id: string;
  slug: string;
  name: string;
  teluguName: string;
  description: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  teluguName: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  accentColor: string;
  dietaryFocus: DietaryType | 'mixed';
  featuredOrder: number;
  subcategories: Subcategory[];
}

export interface RecipeStep {
  stepNumber: number;
  title: string;
  instruction: string;
}

export interface Recipe {
  id: string;
  slug: string;
  title: string;
  teluguTitle: string;
  subtitle: string;
  prepTime: string;
  servings: string;
  difficulty: 'Quick & Easy' | 'Traditional Favorite';
  featuredPairingLabel: string;
  featuredProductId: string;
  relatedProductIds: string[];
  image: string;
  imageAlt: string;
  videoUrl?: string;
  videoPoster?: string;
  isIllustrativeMedia: boolean;
  ingredients: string[];
  steps: RecipeStep[];
  servingTip: string;
}

export interface Testimonial {
  id: string;
  customerName: string;
  location: string;
  productOrdered: string;
  rating: number;
  quote: string;
  teluguQuote?: string;
  isDemoSample: true;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  categoryLabel: string;
  mediaType: 'image' | 'video';
  src: string;
  poster?: string;
  alt: string;
  linkedProductSlug?: string;
  isIllustrative: boolean;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  productSlug: string;
  productName: string;
  teluguName: string;
  variantId: string;
  weight: string;
  unitPrice: number;
  originalUnitPrice?: number;
  quantity: number;
  maxStock: number;
  image: string;
  dietaryType: DietaryType;
}

export interface CouponConfig {
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  minOrderAmount: number;
  isActive: boolean;
  isDemoCoupon: boolean;
}

export interface ComboDiscountRule {
  enabled: boolean;
  minItems: number;
  discountPercentage: number;
  label: string;
}

export type PaymentMethod = 'cod-demo' | 'whatsapp' | 'online-unavailable';

export interface CheckoutAddress {
  customerName: string;
  mobile: string;
  email: string;
  houseNumber: string;
  street: string;
  area: string;
  city: string;
  state: string;
  pinCode: string;
  deliveryInstructions?: string;
  whatsappConsent?: boolean;
}

export interface DemoOrder {
  orderId: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  deliveryCharge: number;
  discountAmount: number;
  couponCode?: string;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  address: CheckoutAddress;
  whatsappMessage?: string;
  isDemoOrder: true;
}

export interface ProductQueryParams {
  categoryId?: string;
  subcategoryId?: string;
  dietaryType?: DietaryType | 'all';
  spiceLevels?: SpiceLevel[];
  weights?: string[];
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  search?: string;
  sortBy?: 'featured' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc';
  featuredOnly?: boolean;
  bestsellerOnly?: boolean;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
