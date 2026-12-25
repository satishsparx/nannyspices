import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'info' | 'warning' | 'error';
}

export interface UiState {
  toasts: ToastMessage[];
  isSearchModalOpen: boolean;
  isMobileMenuOpen: boolean;
  liveAnnouncement: string;
}

const initialState: UiState = {
  toasts: [],
  isSearchModalOpen: false,
  isMobileMenuOpen: false,
  liveAnnouncement: '',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    pushToast(
      state,
      action: PayloadAction<Omit<ToastMessage, 'id'> & { id?: string }>,
    ) {
      const id = action.payload.id ?? `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      state.toasts.push({
        id,
        title: action.payload.title,
        description: action.payload.description,
        variant: action.payload.variant,
      });
      if (state.toasts.length > 4) {
        state.toasts.shift();
      }
      state.liveAnnouncement = action.payload.description
        ? `${action.payload.title}: ${action.payload.description}`
        : action.payload.title;
    },
    dismissToast(state, action: PayloadAction<string>) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
    setSearchModalOpen(state, action: PayloadAction<boolean>) {
      state.isSearchModalOpen = action.payload;
    },
    setMobileMenuOpen(state, action: PayloadAction<boolean>) {
      state.isMobileMenuOpen = action.payload;
    },
    announceMessage(state, action: PayloadAction<string>) {
      state.liveAnnouncement = action.payload;
    },
  },
});

export const {
  pushToast,
  dismissToast,
  setSearchModalOpen,
  setMobileMenuOpen,
  announceMessage,
} = uiSlice.actions;
export default uiSlice.reducer;
