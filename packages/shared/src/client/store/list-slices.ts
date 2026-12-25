import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState: [] as string[],
  reducers: {
    // Keeps a star that was added before the saved list had loaded.
    watchlistLoaded: (state, action: PayloadAction<string[]>) => [
      ...new Set([...action.payload, ...state]),
    ],
    watchlistReplaced: (_, action: PayloadAction<string[]>) => action.payload,
    watchToggled(state, action: PayloadAction<string>) {
      const index = state.indexOf(action.payload);
      if (index === -1) state.push(action.payload);
      else state.splice(index, 1);
    },
  },
});

export const { watchlistLoaded, watchlistReplaced, watchToggled } = watchlistSlice.actions;
export const watchlistReducer = watchlistSlice.reducer;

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
