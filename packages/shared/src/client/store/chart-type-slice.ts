import { createSlice } from '@reduxjs/toolkit';

// Kept outside the stock page, so opening another stock keeps the same chart.
const chartTypeSlice = createSlice({
  name: 'chartType',
  initialState: 'line' as 'line' | 'candles',
  reducers: { chartTypeToggled: (type) => (type === 'line' ? 'candles' : 'line') },
});

export const { chartTypeToggled } = chartTypeSlice.actions;
export const chartTypeReducer = chartTypeSlice.reducer;
