import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Period } from '../../history';

// Both are kept outside the stock page, so opening another stock keeps the same choices.
const periodSlice = createSlice({
  name: 'period',
  initialState: '1D' as Period,
  reducers: { periodChanged: (_state, action: PayloadAction<Period>) => action.payload },
});

export const { periodChanged } = periodSlice.actions;
export const periodReducer = periodSlice.reducer;

const chartTypeSlice = createSlice({
  name: 'chartType',
  initialState: 'line' as 'line' | 'candles',
  reducers: { chartTypeToggled: (type) => (type === 'line' ? 'candles' : 'line') },
});

export const { chartTypeToggled } = chartTypeSlice.actions;
export const chartTypeReducer = chartTypeSlice.reducer;
