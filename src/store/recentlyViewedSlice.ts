import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { safeReadStorage, safeWriteStorage } from '@/utils/storage';

const RECENTLY_VIEWED_KEY = 'nanny_spices_recently_viewed_v1';

export interface RecentlyViewedState {
  productIds: string[];
}

const initialState: RecentlyViewedState = {
  productIds: safeReadStorage<string[]>(RECENTLY_VIEWED_KEY, []),
};

const recentlyViewedSlice = createSlice({
  name: 'recentlyViewed',
  initialState,
  reducers: {
    recordProductView(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.productIds = [id, ...state.productIds.filter((x) => x !== id)].slice(0, 8);
      safeWriteStorage(RECENTLY_VIEWED_KEY, state.productIds);
    },
  },
});

export const { recordProductView } = recentlyViewedSlice.actions;
export default recentlyViewedSlice.reducer;
