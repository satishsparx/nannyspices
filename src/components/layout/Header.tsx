import { useRef, useState } from 'react';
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
import { useAppDispatch, useAppSelector } from '@/store';
import { openCartDrawer } from '@/store/cartSlice';
import { setMobileMenuOpen, setSearchModalOpen } from '@/store/uiSlice';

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

  const [shopOpen, setShopOpen] = useState(false);
  const shopButtonRef = useRef<HTMLButtonElement>(null);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  return (
    <>
      <header
        className="sticky top-0 z-40 border-b border-earth-900/10 bg-cream-100/95 backdrop-blur-md"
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

          {/* Desktop navigation */}
          <nav aria-label="Main navigation" className="hidden xl:flex xl:items-center xl:gap-1">
            <NavLink to="/" end className={({ isActive }) => `rounded-full px-3 py-2 text-sm font-semibold ${isActive ? 'bg-chilli-500/10 text-chilli-600' : 'text-earth-800 hover:text-chilli-600'}`}>
              Home
            </NavLink>
            <div
              className="relative"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setShopOpen(false);
              }}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  setShopOpen(false);
                  shopButtonRef.current?.focus();
                }
              }}
            >
              <button
                ref={shopButtonRef}
                type="button"
                aria-expanded={shopOpen}
                aria-controls="shop-navigation"
                onClick={() => setShopOpen(!shopOpen)}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold ${shopOpen ? 'bg-chilli-500/10 text-chilli-600' : 'text-earth-800 hover:text-chilli-600'}`}
              >
                Shop <ChevronDown className={`h-4 w-4 transition-transform ${shopOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {shopOpen && (
                <div id="shop-navigation" className="absolute left-0 top-full z-50 mt-2 w-56 rounded-2xl border border-earth-900/15 bg-cream-100 p-2 shadow-warm-md">
                  {[PRIMARY_NAV[1], ...PRIMARY_NAV.filter((item) => item.categorySlug)].map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setShopOpen(false)}
                      className={({ isActive }) => `block rounded-lg px-3 py-2.5 text-sm font-semibold ${isActive ? 'bg-chilli-500/10 text-chilli-600' : 'text-earth-800 hover:bg-cream-300'}`}
                    >
                      {item.to === '/shop' ? 'Shop all products' : item.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
            <NavLink to="/our-story" className={({ isActive }) => `rounded-full px-3 py-2 text-sm font-semibold ${isActive ? 'bg-chilli-500/10 text-chilli-600' : 'text-earth-800 hover:text-chilli-600'}`}>
              Our Story
            </NavLink>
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
