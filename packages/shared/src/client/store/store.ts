import { configureStore } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';
import { actionListener } from './analytics';
import { chartTypeReducer, periodReducer } from './chart-slices';
import { pricesReducer } from './prices-slice';
import { recentSearchesReducer } from './recent-searches-slice';
import { watchlistReducer } from './watchlist-slice';

export const createStore = () =>
  configureStore({
    reducer: {
      chartType: chartTypeReducer,
      period: periodReducer,
      prices: pricesReducer,
      recentSearches: recentSearchesReducer,
      watchlist: watchlistReducer,
    },
    middleware: (defaults) => defaults().prepend(actionListener.middleware),
  });

export type AppStore = ReturnType<typeof createStore>;
export type AppState = ReturnType<AppStore['getState']>;

export const useAppSelector = useSelector.withTypes<AppState>();
