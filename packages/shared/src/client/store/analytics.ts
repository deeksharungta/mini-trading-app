import { createListenerMiddleware } from '@reduxjs/toolkit';
import { focusManager } from '@tanstack/react-query';
import type { Period } from '../../history';
import { chartTypeToggled, periodChanged } from './chart-slices';
import { connectionLost } from './prices-slice';
import { stockSearched } from './recent-searches-slice';
import type { AppState, AppStore } from './store';
import { watchToggled } from './watchlist-slice';

type WatchlistChange = { symbol: string; watchlist_size: number };

// Every event both apps send. Never add anything private, such as search text.
type Events = {
  'watchlist:stock_add': WatchlistChange;
  'watchlist:stock_remove': WatchlistChange;
  'chart:period_select': { period: Period };
  'chart:type_select': { type: 'line' | 'candles' };
  'search:stock_open': { symbol: string };
  'prices:connection_lose': Record<string, never>;
};

export interface Analytics {
  capture<Name extends keyof Events>(name: Name, properties: Events[Name]): void;
}

export const actionListener = createListenerMiddleware();

export function sendEvents(store: AppStore, analytics: Analytics) {
  const listen = actionListener.startListening;
  const stops = [
    listen({
      actionCreator: watchToggled,
      effect: ({ payload: symbol }) => {
        const { watchlist } = store.getState();
        analytics.capture(
          watchlist.includes(symbol) ? 'watchlist:stock_add' : 'watchlist:stock_remove',
          { symbol, watchlist_size: watchlist.length },
        );
      },
    }),
    listen({
      actionCreator: periodChanged,
      effect: ({ payload: period }) => analytics.capture('chart:period_select', { period }),
    }),
    listen({
      actionCreator: chartTypeToggled,
      effect: () => analytics.capture('chart:type_select', { type: store.getState().chartType }),
    }),
    listen({
      actionCreator: stockSearched,
      effect: ({ payload: symbol }) => analytics.capture('search:stock_open', { symbol }),
    }),
    listen({
      actionCreator: connectionLost,
      effect: (_, { getOriginalState }) => {
        const { connection } = (getOriginalState() as AppState).prices;
        // Leaving the app also closes the connection, and that isn't a problem.
        if (connection === 'connected' && focusManager.isFocused()) {
          analytics.capture('prices:connection_lose', {});
        }
      },
    }),
  ];
  return () => stops.forEach((stop) => stop());
}
