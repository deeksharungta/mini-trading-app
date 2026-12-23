import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Period } from '../../history';

// Kept outside the stock page, so opening another stock keeps the same period.
const periodSlice = createSlice({
  name: 'period',
  initialState: '1D' as Period,
  reducers: { periodChanged: (_state, action: PayloadAction<Period>) => action.payload },
});

export const { periodChanged } = periodSlice.actions;
export const periodReducer = periodSlice.reducer;
