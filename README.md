# Nanny Spices — E-Commerce Storefront

> **Traditional Taste. Timeless Love.** · *From Our Kitchen to Your Heart.*

A modern, editorial Indian food e-commerce storefront built for **Nanny Spices**, featuring traditional Andhra and Telugu spices, homemade-style podis, vegetarian & non-vegetarian pickles, crisp vadiyalu, and sun-dried coastal seafood.

> **Important Preview Notice:** This initial release operates entirely on centralized static JSON/TypeScript data without a live backend. Prices, inventory levels, sample ratings, ingredient notes, shelf-life estimates, and demo checkout orders are clearly marked as illustrative storefront previews until confirmed by the business owner.

---

## Tech Stack

- **React 19** & **TypeScript** (`strict: true`)
- **Vite** & **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Motion (Framer Motion)** & **GSAP (`ScrollTrigger`)** with `prefers-reduced-motion` support
- **React Router** (`createBrowserRouter` with lazy-loaded route chunks)
- **Redux Toolkit** with **LocalStorage** persistence (cart, wishlist, recently viewed, demo orders)
- **Swiper.js**, **Lucide React**, **React Hook Form** & **Zod**
- **ESLint** (`eslint.config.js`)

---

## Installation & Development Commands

```bash
# Install dependencies
npm install

# Start development server (includes dev-only demo testimonials preview)
npm run dev

# Run ESLint check
npm run lint

# Typecheck & build production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## Folder Structure

```text
public/
  media/
    images/              # Optimized WebP product, category, kitchen & meal photography
    videos/              # Optimized looping WebM culinary preview reels
  favicon.svg
  robots.txt
  sitemap.xml
src/
  components/
    common/              # ProductCard, CategoryCard, ProductGallery, QuickViewModal, SearchBar, Breadcrumbs
    layout/              # AnnouncementBar, Header (+ Mega Menu), Footer, MobileBottomBar
    ui/                  # Button, Badge, PriceDisplay, WeightSelector, QuantitySelector, Modal, Drawer, Accordion, Toast, Skeleton, EmptyState, VideoPlayer
  data/
    categories.json      # All 6 categories & subcategories
    products.json        # Full product catalog (38 items with INR variants, Telugu names & metadata)
    recipes.json         # Serving suggestions & detailed Andhra pairing steps
    gallery.json         # Visual journal images & videos
    testimonials.json    # Demo-only testimonials (auto-hidden in production builds)
    site-config.ts       # Centralized brand settings, WhatsApp number, coupons, delivery thresholds & flags
  features/
    cart/                # CartDrawer & CartPage
    checkout/            # CheckoutPage with RHF + Zod validation & WhatsApp preview
    contact/             # ContactPage, FaqPage & PolicyPage
    home/                # HomePage + Hero, Categories, Bestsellers, Spice Guide, GSAP Craft, Non-Veg, Combo Builder, Story, Recipes, Testimonials & Gallery
    orders/              # OrderConfirmationPage (LocalStorage demo receipts)
    products/            # CatalogPage (filtering, URL params, pagination) & ProductDetailPage
    recipes/             # RecipesPage & RecipeDetailPage
    wishlist/            # WishlistPage
  hooks/                 # useReducedMotionPreference, useSeoMetadata
  layouts/               # MainLayout
  routes/                # AppRouter (lazy-loaded pages)
  services/              # Backend-ready async service layer (product.service.ts, order.service.ts, content.service.ts)
  store/                 # Redux Toolkit slices & store
  styles/                # theme.css (Tailwind CSS v4 @theme brand tokens)
  types/                 # Strict domain TypeScript definitions
  utils/                 # INR price formatters, spice metadata, LocalStorage helpers, WhatsApp encoder
```

---

## How to Manage Catalogue & Settings

### 1. Add or Edit Products
Open `src/data/products.json`. Each item follows the `Product` interface in `src/types/domain.ts`:
- Set `categoryId` (`spices`, `traditional-podis`, `veg-pickles`, `non-veg-pickles`, `vadiyalu`, `dry-non-veg`).
- Update `variants` to add or edit pack weights (`100g`, `250g`, `500g`, `1kg`), `price` (in INR), `originalPrice`, `stock`, and `sku`.
- Once verified batch ingredients, shelf life, and real reviews are confirmed by the business owner, set `isProductionVerified: true`, `shelfLifeVerified: true`, and `reviewsVerified: true` (this also activates full commercial `Product` JSON-LD structured data automatically).

### 2. Update Prices, Delivery Charges & Coupons
- **Product prices:** Edit the `variants[].price` and `variants[].originalPrice` fields in `src/data/products.json`.
- **Delivery charges, free shipping threshold & coupon codes:** Edit `src/data/site-config.ts` (`delivery.standardCharge`, `delivery.freeDeliveryThreshold`, `coupons`, and `comboDiscount`).

### 3. Replace Images and Videos
- Place optimized `.webp` images inside `public/media/images/` and `.webm` / `.mp4` clips inside `public/media/videos/`.
- Update the `/media/images/...` and `/media/videos/...` paths in `src/data/products.json`, `src/data/categories.json`, `src/data/recipes.json`, and `src/data/gallery.json`.
- Keep image aspect ratios consistent (`4:3` for product/category cards, `16:9` or `16:10` for hero and story panels) and include descriptive `alt` text.

### 4. Configure WhatsApp Ordering
Do not hardcode random phone numbers. Configure the official business WhatsApp number via:
1. Environment variable `VITE_WHATSAPP_NUMBER` (digits with country code, e.g. `91XXXXXXXXXX`), or
2. `src/data/site-config.ts` (`contact.whatsappNumber`).

When unconfigured, Checkout still generates a reviewable formatted order message and opens `wa.me/?text=...` cleanly without inventing a dummy phone number.

### 5. Testimonials & Business Compliance Flags
- Demo testimonials (`src/data/testimonials.json`) render **only in development** (`import.meta.env.DEV`) and automatically hide in production builds (`npm run build` / `npm run preview`) until `features.hasVerifiedTestimonials` is set to `true` in `src/data/site-config.ts`.
- Update `VITE_FSSAI_NUMBER`, `VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE`, and `VITE_SITE_URL` in `.env` (see `.env.example`) or `src/data/site-config.ts` before launch.

---

## Connecting a Backend Later

All UI components fetch data exclusively through async methods in:
- `src/services/product.service.ts` (`getAllProducts`, `queryProducts`, `getProductBySlug`, `getProductsByCategory`, `searchProducts`, `getRelatedProducts`)
- `src/services/order.service.ts` (`createDemoOrder`, `getDemoOrderById`, `getRecentDemoOrders`)
- `src/services/content.service.ts` (`getRecipes`, `getRecipeBySlug`, `getGalleryItems`, `getTestimonials`)

To migrate to a REST or GraphQL API, swap the static JSON lookups inside `src/services/` with `fetch` / API client calls returning the same TypeScript interfaces (`Product`, `Category`, `DemoOrder`, etc.) — **zero UI component rewrites required**.

---

## Deployment

Run `npm run build` to produce the static production bundle in `dist/`.
Deploy `dist/` to Vercel, Netlify, Cloudflare Pages, or any static host configured with SPA fallback routing (`/* -> /index.html`).
