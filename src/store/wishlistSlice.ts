import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { safeReadStorage, safeWriteStorage } from '@/utils/storage';

const WISHLIST_STORAGE_KEY = 'nanny_spices_wishlist_v1';

export interface WishlistState {
  productIds: string[];
}

const initialState: WishlistState = {
  productIds: safeReadStorage<string[]>(WISHLIST_STORAGE_KEY, []),
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlist(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.productIds.includes(id)) {
        state.productIds = state.productIds.filter((item) => item !== id);
      } else {
        state.productIds.unshift(id);
      }
      safeWriteStorage(WISHLIST_STORAGE_KEY, state.productIds);
    },
    removeFromWishlist(state, action: PayloadAction<string>) {
      state.productIds = state.productIds.filter((item) => item !== action.payload);
      safeWriteStorage(WISHLIST_STORAGE_KEY, state.productIds);
    },
    clearWishlist(state) {
      state.productIds = [];
      safeWriteStorage(WISHLIST_STORAGE_KEY, state.productIds);
    },
  },
});

export const { toggleWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
