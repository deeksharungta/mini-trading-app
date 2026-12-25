import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const MOST_VIEWS = 5;
const newestFirst = (symbols: string[]) => [...new Set(symbols)].slice(0, MOST_VIEWS);

const recentlyViewedSlice = createSlice({
  name: 'recentlyViewed',
  initialState: [] as string[],
  reducers: {
    // Keeps a stock that was opened before the saved list had loaded.
    viewsLoaded: (state, action: PayloadAction<string[]>) =>
      newestFirst([...state, ...action.payload]),
    viewsReplaced: (_, action: PayloadAction<string[]>) => action.payload,
    stockViewed: (state, action: PayloadAction<string>) => newestFirst([action.payload, ...state]),
  },
});

export const { viewsLoaded, viewsReplaced, stockViewed } = recentlyViewedSlice.actions;
export const recentlyViewedReducer = recentlyViewedSlice.reducer;
