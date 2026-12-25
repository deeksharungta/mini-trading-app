import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const MOST_SEARCHES = 5;
const newestFirst = (symbols: string[]) => [...new Set(symbols)].slice(0, MOST_SEARCHES);

const recentSearchesSlice = createSlice({
  name: 'recentSearches',
  initialState: [] as string[],
  reducers: {
    // Keeps a stock that was opened before the saved list had loaded.
    searchesLoaded: (state, action: PayloadAction<string[]>) =>
      newestFirst([...state, ...action.payload]),
    searchesReplaced: (_, action: PayloadAction<string[]>) => action.payload,
    stockSearched: (state, action: PayloadAction<string>) =>
      newestFirst([action.payload, ...state]),
  },
});

export const { searchesLoaded, searchesReplaced, stockSearched } = recentSearchesSlice.actions;
export const recentSearchesReducer = recentSearchesSlice.reducer;
