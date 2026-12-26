import { focusManager, QueryClient } from '@tanstack/react-query';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { sendEvents, sendLoadErrors, stockOpened } from './analytics';
import { chartTypeToggled, periodChanged } from './chart-slices';
import { connectionLost, pricesReceived } from './prices-slice';
import { createStore } from './store';
import { watchlistLoaded, watchToggled } from './watchlist-slice';

const capture = vi.fn();
let store: ReturnType<typeof createStore>;
let stop: () => void;

beforeEach(() => {
  capture.mockClear();
  store = createStore();
  stop = sendEvents(store, { capture });
});

afterEach(() => {
  stop();
  focusManager.setFocused(undefined);
});

const receivePrices = () => store.dispatch(pricesReceived({ source: 'simulated', quotes: [] }));

test('sends each thing someone does once', () => {
  store.dispatch(watchlistLoaded(['KO']));
  store.dispatch(watchToggled('AAPL'));
  store.dispatch(watchToggled('AAPL'));
  store.dispatch(periodChanged('1W'));
  store.dispatch(chartTypeToggled());
  store.dispatch(stockOpened({ symbol: 'NVDA', from: 'search' }));
  expect(capture.mock.calls).toEqual([
    ['watchlist:stock_add', { symbol: 'AAPL', watchlist_size: 2 }],
    ['watchlist:stock_remove', { symbol: 'AAPL', watchlist_size: 1 }],
    ['chart:period_select', { period: '1W' }],
    ['chart:type_select', { type: 'candles' }],
    ['stock:open', { symbol: 'NVDA', from: 'search' }],
  ]);
});

test('a lost connection is sent once, however often it retries', () => {
  focusManager.setFocused(true);
  receivePrices();
  store.dispatch(connectionLost());
  store.dispatch(connectionLost());
  expect(capture.mock.calls).toEqual([['prices:connection_lose', {}]]);
});

test('leaving the app is not a lost connection', () => {
  focusManager.setFocused(false);
  receivePrices();
  store.dispatch(connectionLost());
  expect(capture).not.toHaveBeenCalled();
});

test('a failed load is sent once, and only when there is nothing to show', async () => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const stopErrors = sendLoadErrors(client, { capture });
  const load = (key: string) =>
    client
      .fetchQuery({ queryKey: [key, 'AAPL'], queryFn: () => Promise.reject(new Error('down')) })
      .catch(() => {});

  client.setQueryData(['stocks', 'AAPL'], [], { updatedAt: 1 });
  await load('stocks');
  await load('history');
  await load('history');
  stopErrors();
  await load('details');
  expect(capture.mock.calls).toEqual([['load:fail', { what: 'history' }]]);
});
