import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PriceSourceName, Quote } from '../../stocks';

export type Connection = 'connecting' | 'connected' | 'reconnecting';

interface PricesState {
  connection: Connection;
  source: PriceSourceName | null;
  quotes: Record<string, Quote>;
}

const initialState: PricesState = { connection: 'connecting', source: null, quotes: {} };

const pricesSlice = createSlice({
  name: 'prices',
  initialState,
  reducers: {
    pricesReceived(state, action: PayloadAction<{ source: PriceSourceName; quotes: Quote[] }>) {
      state.connection = 'connected';
      state.source = action.payload.source;
      for (const quote of action.payload.quotes) state.quotes[quote.symbol] = quote;
    },
    connectionLost(state) {
      state.connection = 'reconnecting';
    },
  },
});

export const { pricesReceived, connectionLost } = pricesSlice.actions;
export const pricesReducer = pricesSlice.reducer;
