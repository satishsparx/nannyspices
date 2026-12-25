import { NavLink } from 'react-router-dom';
import { Grid2X2, Heart, Home, Search, ShoppingBag } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store';
import { openCartDrawer } from '@/store/cartSlice';
import { setSearchModalOpen } from '@/store/uiSlice';

export function MobileBottomBar() {
  const dispatch = useAppDispatch();
  const cartCount = useAppSelector((s) =>
    s.cart.items.reduce((sum, i) => sum + i.quantity, 0),
  );
  const wishlistCount = useAppSelector((s) => s.wishlist.productIds.length);

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-earth-900/12 bg-cream-100/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <div className="grid h-16 grid-cols-5 items-center">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold ${
              isActive ? 'text-chilli-600' : 'text-earth-700'
            }`
          }
        >
          <Home className="h-5 w-5" aria-hidden="true" />
          <span>Home</span>
        </NavLink>

        <NavLink
          to="/shop"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold ${
              isActive ? 'text-chilli-600' : 'text-earth-700'
            }`
          }
        >
          <Grid2X2 className="h-5 w-5" aria-hidden="true" />
          <span>Categories</span>
        </NavLink>

        <button
          type="button"
          onClick={() => dispatch(setSearchModalOpen(true))}
          className="flex cursor-pointer flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold text-earth-700"
        >
          <Search className="h-5 w-5" aria-hidden="true" />
          <span>Search</span>
        </button>

        <NavLink
          to="/wishlist"
          className={({ isActive }) =>
            `relative flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold ${
              isActive ? 'text-chilli-600' : 'text-earth-700'
            }`
          }
        >
          <div className="relative">
            <Heart className="h-5 w-5" aria-hidden="true" />
            {wishlistCount > 0 && (
              <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-turmeric-400 px-1 text-[9px] font-bold text-earth-950">
                {wishlistCount}
              </span>
            )}
          </div>
          <span>Wishlist</span>
        </NavLink>

        <button
          type="button"
          onClick={() => dispatch(openCartDrawer())}
          className="relative flex cursor-pointer flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold text-earth-800"
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5 text-chilli-500" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-chilli-500 px-1 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </div>
          <span>Cart</span>
        </button>
      </div>
    </nav>
  );
}
