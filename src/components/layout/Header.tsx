import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
} from 'lucide-react';
import { AccountModal } from '@/components/common/AccountModal';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Drawer } from '@/components/ui/Drawer';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import { productService } from '@/services/product.service';
import { useAppDispatch, useAppSelector } from '@/store';
import { openCartDrawer } from '@/store/cartSlice';
import { setMobileMenuOpen, setSearchModalOpen } from '@/store/uiSlice';
import type { Category, Product } from '@/types/domain';
import { formatPrice, getStartingPrice } from '@/utils/formatters';

interface NavCategoryLink {
  label: string;
  to: string;
  categorySlug?: string;
}

const PRIMARY_NAV: NavCategoryLink[] = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Spices', to: '/category/spices', categorySlug: 'spices' },
  { label: 'Podis', to: '/category/traditional-podis', categorySlug: 'traditional-podis' },
  { label: 'Pickles', to: '/category/veg-pickles', categorySlug: 'veg-pickles' },
  { label: 'Non-Veg Pickles', to: '/category/non-veg-pickles', categorySlug: 'non-veg-pickles' },
  { label: 'Dry Non-Veg', to: '/category/dry-non-veg', categorySlug: 'dry-non-veg' },
  { label: 'Vadiyalu', to: '/category/vadiyalu', categorySlug: 'vadiyalu' },
  { label: 'Our Story', to: '/our-story' },
];

export function Header() {
  const dispatch = useAppDispatch();
  const cartCount = useAppSelector((s) =>
    s.cart.items.reduce((sum, i) => sum + i.quantity, 0),
  );
  const wishlistCount = useAppSelector((s) => s.wishlist.productIds.length);
  const isMobileMenuOpen = useAppSelector((s) => s.ui.isMobileMenuOpen);
  const reducedMotion = useReducedMotionPreference();

  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeMegaSlug, setActiveMegaSlug] = useState<string | null>(null);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  useEffect(() => {
    productService.getCategories().then(setCategories);
    productService.getAllProducts().then(setProducts);
  }, []);

  const activeCategory = categories.find((c) => c.slug === activeMegaSlug) ?? null;
  const activeFeaturedProducts = activeCategory
    ? products.filter((p) => p.categoryId === activeCategory.id).slice(0, 3)
    : [];

  return (
    <>
      <header
        className="sticky top-0 z-40 border-b border-earth-900/10 bg-cream-100/95 backdrop-blur-md"
        onMouseLeave={() => setActiveMegaSlug(null)}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[74px] sm:px-6 lg:px-8">
          {/* Mobile menu button + Brand */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => dispatch(setMobileMenuOpen(true))}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-earth-900/15 bg-white text-earth-900 transition hover:border-chilli-500 hover:text-chilli-500 xl:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <BrandLogo />
          </div>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden xl:flex xl:items-center xl:gap-0.5">
            {PRIMARY_NAV.map((item) => (
              <div
                key={item.to}
                className="relative"
                onMouseEnter={() =>
                  setActiveMegaSlug(item.categorySlug ?? null)
                }
              >
                <NavLink
                  to={item.to}
                  onFocus={() => setActiveMegaSlug(item.categorySlug ?? null)}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-semibold transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-chilli-500/10 text-chilli-600'
                        : 'text-earth-800 hover:bg-earth-900/5 hover:text-chilli-600'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  {item.categorySlug && (
                    <ChevronDown
                      className={`h-3 w-3 opacity-60 transition-transform ${
                        activeMegaSlug === item.categorySlug ? 'rotate-180 text-chilli-500' : ''
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </NavLink>
              </div>
            ))}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => dispatch(setSearchModalOpen(true))}
              aria-label="Open product search"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-earth-900/10 bg-white text-earth-800 transition hover:border-chilli-500 hover:text-chilli-600"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlistCount} saved items)`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-earth-900/10 bg-white text-earth-800 transition hover:border-chilli-500 hover:text-chilli-600"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              {wishlistCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-turmeric-400 px-1 text-[10px] font-bold text-earth-950">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => dispatch(openCartDrawer())}
              aria-label={`Open shopping cart (${cartCount} items)`}
              className="relative flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-chilli-500/20 bg-chilli-500 px-3.5 text-white shadow-warm-xs transition hover:bg-chilli-600"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="hidden text-xs font-semibold sm:inline">Cart</span>
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={cartCount}
                  initial={reducedMotion ? undefined : { scale: 0.7 }}
                  animate={{ scale: 1 }}
                  className="flex h-5 min-w-5 items-center justify-center rounded-full bg-turmeric-400 px-1.5 text-[11px] font-bold text-earth-950 tabular-nums"
                >
                  {cartCount}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setIsAccountOpen(true)}
              aria-label="Open guest profile and recent demo orders"
              className="hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-earth-900/10 bg-white text-earth-800 transition hover:border-chilli-500 hover:text-chilli-600 sm:flex"
            >
              <User className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Rich Category Mega Menu */}
        <AnimatePresence>
          {activeCategory && (
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: reducedMotion ? 0 : 0.18 }}
              className="hidden border-t border-earth-900/10 bg-cream-100 shadow-warm-lg xl:block"
            >
              <div className="mx-auto grid max-w-7xl grid-cols-12 gap-6 px-8 py-6">
                {/* Category Hero Card */}
                <div className="col-span-4 overflow-hidden rounded-2xl border border-earth-900/10 bg-white">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={activeCategory.image}
                      alt={activeCategory.imageAlt}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-earth-950/75 to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                      <p lang="te" className="font-telugu text-xs text-turmeric-300">
                        {activeCategory.teluguName}
                      </p>
                      <p className="font-display text-lg font-bold">{activeCategory.name}</p>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-xs leading-relaxed text-earth-600">
                      {activeCategory.description}
                    </p>
                    <Link
                      to={`/category/${activeCategory.slug}`}
                      onClick={() => setActiveMegaSlug(null)}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-chilli-600 hover:underline"
                    >
                      <span>View all {activeCategory.name}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {/* Subcategories */}
                <div className="col-span-3 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-earth-500">
                    Subcategories
                  </p>
                  <ul className="space-y-2">
                    {activeCategory.subcategories.map((sub) => (
                      <li key={sub.id}>
                        <Link
                          to={`/category/${activeCategory.slug}?sub=${sub.id}`}
                          onClick={() => setActiveMegaSlug(null)}
                          className="block rounded-xl border border-transparent bg-white p-3 transition hover:border-chilli-500/30 hover:shadow-warm-xs"
                        >
                          <p className="text-sm font-bold text-earth-900">{sub.name}</p>
                          <p lang="te" className="font-telugu text-[11px] text-chilli-600">
                            {sub.teluguName}
                          </p>
                          <p className="mt-0.5 text-xs text-earth-500">{sub.description}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Featured Products in Category */}
                <div className="col-span-5 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-earth-500">
                    Signature Varieties
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {activeFeaturedProducts.map((product) => (
                      <Link
                        key={product.id}
                        to={`/products/${product.slug}`}
                        onClick={() => setActiveMegaSlug(null)}
                        className="group rounded-2xl border border-earth-900/10 bg-white p-2.5 transition hover:border-chilli-500/40 hover:shadow-warm-xs"
                      >
                        <div className="aspect-[4/3] overflow-hidden rounded-xl bg-cream-200">
                          <img
                            src={product.images[0]?.url}
                            alt={product.name}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <p className="mt-2 truncate text-xs font-bold text-earth-900 group-hover:text-chilli-600">
                          {product.name}
                        </p>
                        <p lang="te" className="font-telugu truncate text-[10px] text-earth-500">
                          {product.teluguName}
                        </p>
                        <p className="mt-1 text-xs font-bold text-chilli-600">
                          From {formatPrice(getStartingPrice(product))}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Animated Navigation Drawer */}
      <Drawer
        isOpen={isMobileMenuOpen}
        onClose={() => dispatch(setMobileMenuOpen(false))}
        side="left"
        title="Nanny Spices"
        subtitle="Traditional Taste. Timeless Love."
      >
        <div className="space-y-6">
          <nav aria-label="Mobile menu" className="space-y-1">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => dispatch(setMobileMenuOpen(false))}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-chilli-500 text-white'
                      : 'text-earth-900 hover:bg-cream-200'
                  }`
                }
              >
                <span>{item.label}</span>
                <ArrowRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              </NavLink>
            ))}
          </nav>

          <div className="border-t border-earth-900/10 pt-4">
            <p className="mb-2 px-2 text-xs font-bold uppercase tracking-wider text-earth-500">
              Explore More
            </p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Recipes', to: '/recipes' },
                { label: 'Wishlist', to: '/wishlist' },
                { label: 'FAQ', to: '/faq' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => dispatch(setMobileMenuOpen(false))}
                  className="rounded-xl border border-earth-900/10 bg-white px-3 py-2 text-xs font-semibold text-earth-800 hover:border-chilli-500 hover:text-chilli-600"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              dispatch(setMobileMenuOpen(false));
              setIsAccountOpen(true);
            }}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-earth-900/15 bg-white py-2.5 text-xs font-semibold text-earth-900"
          >
            <User className="h-4 w-4 text-chilli-500" aria-hidden="true" />
            <span>Guest Profile & Demo Orders</span>
          </button>
        </div>
      </Drawer>

      <AccountModal isOpen={isAccountOpen} onClose={() => setIsAccountOpen(false)} />
    </>
  );
}
