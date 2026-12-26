import { createAction, createListenerMiddleware } from '@reduxjs/toolkit';
import { focusManager, type QueryClient } from '@tanstack/react-query';
import type { Period } from '../../history';
import { chartTypeToggled, periodChanged } from './chart-slices';
import { connectionLost } from './prices-slice';
import type { AppState, AppStore } from './store';
import { watchToggled } from './watchlist-slice';

export type OpenedFrom = 'list' | 'search' | 'recent' | 'moves' | 'watchlist';
type StockOpen = { symbol: string; from: OpenedFrom };
type WatchlistChange = { symbol: string; watchlist_size: number };

// Every event both apps send. Never add anything private, such as search text.
type Events = {
  'watchlist:stock_add': WatchlistChange;
  'watchlist:stock_remove': WatchlistChange;
  'chart:period_select': { period: Period };
  'chart:type_select': { type: 'line' | 'candles' };
  'stock:open': StockOpen;
  'load:fail': { what: string };
  'prices:connection_lose': Record<string, never>;
};

export interface Analytics {
  capture<Name extends keyof Events>(name: Name, properties: Events[Name]): void;
}

export const stockOpened = createAction<StockOpen>('analytics/stockOpened');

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
      actionCreator: stockOpened,
      effect: ({ payload }) => analytics.capture('stock:open', payload),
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

// Sent once for each thing that fails before it has anything to show, not for every new try.
export const sendLoadErrors = (queryClient: QueryClient, analytics: Analytics) =>
  queryClient.getQueryCache().subscribe((event) => {
    if (event.type !== 'updated' || event.action.type !== 'error') return;
    const { data, errorUpdateCount } = event.query.state;
    if (data === undefined && errorUpdateCount === 1) {
      analytics.capture('load:fail', { what: String(event.query.queryKey[0]) });
    }
  });
