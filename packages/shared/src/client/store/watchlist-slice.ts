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
