import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState: [] as string[],
  reducers: {
    watchlistLoaded: (_state, action: PayloadAction<string[]>) => action.payload,
    watchToggled(state, action: PayloadAction<string>) {
      const index = state.indexOf(action.payload);
      if (index === -1) state.push(action.payload);
      else state.splice(index, 1);
    },
  },
});

export const { watchlistLoaded, watchToggled } = watchlistSlice.actions;
export const watchlistReducer = watchlistSlice.reducer;
