import { configureStore } from '@reduxjs/toolkit';
import { periodReducer } from './period-slice';
import { pricesReducer } from './prices-slice';
import { watchlistReducer } from './watchlist-slice';

export const createStore = () =>
  configureStore({
    reducer: { period: periodReducer, prices: pricesReducer, watchlist: watchlistReducer },
  });

export type AppStore = ReturnType<typeof createStore>;
export type AppState = ReturnType<AppStore['getState']>;
