import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { siteConfig } from '@/data/site-config';
import type { CartItem } from '@/types/domain';
import { safeReadStorage, safeWriteStorage } from '@/utils/storage';

const CART_STORAGE_KEY = 'nanny_spices_cart_v1';

interface CartPersistedState {
  items: CartItem[];
  couponCode: string | null;
}

export interface CartState extends CartPersistedState {
  isDrawerOpen: boolean;
  lastUpdatedMessage: string;
}

const persisted = safeReadStorage<CartPersistedState>(CART_STORAGE_KEY, {
  items: [],
  couponCode: null,
});

const initialState: CartState = {
  items: persisted.items,
  couponCode: persisted.couponCode,
  isDrawerOpen: false,
  lastUpdatedMessage: '',
};

function persist(state: CartState) {
  safeWriteStorage<CartPersistedState>(CART_STORAGE_KEY, {
    items: state.items,
    couponCode: state.couponCode,
  });
}

export function buildCartItemId(productId: string, variantId: string): string {
  return `${productId}::${variantId}`;
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    openCartDrawer(state) {
      state.isDrawerOpen = true;
    },
    closeCartDrawer(state) {
      state.isDrawerOpen = false;
    },
    addToCart(
      state,
      action: PayloadAction<{
        item: Omit<CartItem, 'cartItemId'>;
        openDrawer?: boolean;
      }>,
    ) {
      const { item, openDrawer = true } = action.payload;
      const cartItemId = buildCartItemId(item.productId, item.variantId);
      const existing = state.items.find((i) => i.cartItemId === cartItemId);

      if (existing) {
        const nextQty = Math.min(existing.maxStock, existing.quantity + item.quantity);
        existing.quantity = nextQty;
        existing.maxStock = item.maxStock;
        existing.unitPrice = item.unitPrice;
        state.lastUpdatedMessage = `Updated ${item.productName} (${item.weight}) quantity to ${nextQty} in your cart.`;
      } else if (item.maxStock > 0) {
        const boundedQty = Math.min(item.maxStock, Math.max(1, item.quantity));
        state.items.push({
          ...item,
          cartItemId,
          quantity: boundedQty,
        });
        state.lastUpdatedMessage = `Added ${item.productName} (${item.weight}) to your cart.`;
      }

      if (openDrawer) {
        state.isDrawerOpen = true;
      }
      persist(state);
    },
    addMultipleToCart(
      state,
      action: PayloadAction<Array<Omit<CartItem, 'cartItemId'>>>,
    ) {
      for (const item of action.payload) {
        const cartItemId = buildCartItemId(item.productId, item.variantId);
        const existing = state.items.find((i) => i.cartItemId === cartItemId);
        if (existing) {
          existing.quantity = Math.min(existing.maxStock, existing.quantity + item.quantity);
        } else if (item.maxStock > 0) {
          state.items.push({
            ...item,
            cartItemId,
            quantity: Math.min(item.maxStock, Math.max(1, item.quantity)),
          });
        }
      }
      state.isDrawerOpen = true;
      state.lastUpdatedMessage = `Added ${action.payload.length} combo items to your cart.`;
      persist(state);
    },
    updateQuantity(
      state,
      action: PayloadAction<{ cartItemId: string; quantity: number }>,
    ) {
      const { cartItemId, quantity } = action.payload;
      const idx = state.items.findIndex((i) => i.cartItemId === cartItemId);
      if (idx === -1) return;

      const target = state.items[idx];
      if (quantity <= 0) {
        state.items.splice(idx, 1);
        state.lastUpdatedMessage = `Removed ${target.productName} from your cart.`;
      } else {
        target.quantity = Math.min(target.maxStock, quantity);
        state.lastUpdatedMessage = `Set ${target.productName} quantity to ${target.quantity}.`;
      }
      persist(state);
    },
    removeFromCart(state, action: PayloadAction<string>) {
      const target = state.items.find((i) => i.cartItemId === action.payload);
      state.items = state.items.filter((i) => i.cartItemId !== action.payload);
      if (target) {
        state.lastUpdatedMessage = `Removed ${target.productName} from your cart.`;
      }
      persist(state);
    },
    applyCouponCode(state, action: PayloadAction<string>) {
      state.couponCode = action.payload.trim().toUpperCase();
      persist(state);
    },
    removeCouponCode(state) {
      state.couponCode = null;
      persist(state);
    },
    clearCart(state) {
      state.items = [];
      state.couponCode = null;
      state.lastUpdatedMessage = 'Cleared all items from your shopping cart.';
      persist(state);
    },
  },
});

export const {
  openCartDrawer,
  closeCartDrawer,
  addToCart,
  addMultipleToCart,
  updateQuantity,
  removeFromCart,
  applyCouponCode,
  removeCouponCode,
  clearCart,
} = cartSlice.actions;

export function selectCartTotals(items: CartItem[], couponCode: string | null) {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  let discountAmount = 0;
  let activeCoupon = null;
  if (couponCode) {
    const matched = siteConfig.coupons.find(
      (c) => c.isActive && c.code.toUpperCase() === couponCode.toUpperCase(),
    );
    if (matched && subtotal >= matched.minOrderAmount) {
      activeCoupon = matched;
      discountAmount =
        matched.discountType === 'percentage'
          ? Math.round((subtotal * matched.value) / 100)
          : matched.value;
    }
  }

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const qualifiesForFreeDelivery =
    subtotal === 0 || discountedSubtotal >= siteConfig.delivery.freeDeliveryThreshold;
  const deliveryCharge = qualifiesForFreeDelivery ? 0 : siteConfig.delivery.standardCharge;
  const totalAmount = discountedSubtotal + deliveryCharge;
  const amountForFreeDelivery = Math.max(
    0,
    siteConfig.delivery.freeDeliveryThreshold - discountedSubtotal,
  );

  return {
    subtotal,
    totalCount,
    discountAmount,
    activeCoupon,
    deliveryCharge,
    totalAmount,
    qualifiesForFreeDelivery,
    amountForFreeDelivery,
  };
}

export default cartSlice.reducer;
