import { expect, test, vi } from 'vitest';
import type { Quote } from '../../stocks';
import { pricesReceived } from './prices-slice';
import { loadWatchlist, syncWatchlist, type DeviceStorage } from './saved-watchlist';
import { createStore } from './store';
import { watchToggled } from './watchlist-slice';

const quote = (symbol: string, price: number): Quote => ({
  symbol,
  price,
  previousClose: 100,
  high: 120,
  low: 90,
});

function memoryStorage(saved: string | null = null) {
  const items = new Map(saved === null ? [] : [['watchlist', saved]]);
  return {
    items,
    getItem: async (key) => items.get(key) ?? null,
    setItem: async (key, value) => void items.set(key, value),
  } satisfies DeviceStorage & { items: Map<string, string> };
}

test('new prices replace only the stocks that changed', () => {
  const store = createStore();
  const both = [quote('AAPL', 100), quote('MSFT', 100)];
  store.dispatch(pricesReceived({ source: 'simulated', quotes: both }));
  const before = store.getState().prices.quotes;
  store.dispatch(pricesReceived({ source: 'live', quotes: [quote('AAPL', 101)] }));
  const { quotes, source } = store.getState().prices;
  expect(source).toBe('live');
  expect(quotes.AAPL!.price).toBe(101);
  expect(quotes.MSFT).toBe(before.MSFT);
});

test('starring a stock twice removes it', () => {
  const store = createStore();
  store.dispatch(watchToggled('AAPL'));
  expect(store.getState().watchlist).toEqual(['AAPL']);
  store.dispatch(watchToggled('AAPL'));
  expect(store.getState().watchlist).toEqual([]);
});

test('the watchlist is still there next time', async () => {
  const storage = memoryStorage();
  const first = createStore();
  syncWatchlist(first, storage);
  first.dispatch(watchToggled('NVDA'));

  const next = createStore();
  await loadWatchlist(next, storage);
  expect(next.getState().watchlist).toEqual(['NVDA']);
});

test('leaves the saved watchlist alone when it cannot be read', async () => {
  const storage = memoryStorage('["NVDA"]');
  const store = createStore();
  syncWatchlist(store, storage);
  await loadWatchlist(store, { ...storage, getItem: () => Promise.reject(new Error('locked')) });
  expect(storage.items.get('watchlist')).toBe('["NVDA"]');
});

test('follows a change made in another tab', () => {
  let changeInOtherTab = (_: string | null) => {};
  const stopListening = vi.fn();
  const storage: DeviceStorage = {
    ...memoryStorage(),
    onChange: (_, listener) => {
      changeInOtherTab = listener;
      return stopListening;
    },
  };
  const store = createStore();
  const stop = syncWatchlist(store, storage);
  store.dispatch(watchToggled('AAPL'));
  changeInOtherTab('["AAPL","MSFT"]');
  expect(store.getState().watchlist).toEqual(['AAPL', 'MSFT']);
  changeInOtherTab('["MSFT"]');
  expect(store.getState().watchlist).toEqual(['MSFT']);
  changeInOtherTab('not json');
  expect(store.getState().watchlist).toEqual(['MSFT']);
  stop();
  expect(stopListening).toHaveBeenCalledOnce();
});

test('keeps a star added before the saved watchlist has loaded', async () => {
  const store = createStore();
  const loading = loadWatchlist(store, memoryStorage('["NVDA","KO"]'));
  store.dispatch(watchToggled('AAPL'));
  await loading;
  expect(store.getState().watchlist).toEqual(['NVDA', 'KO', 'AAPL']);
});

test.each(['not json', '{"a":1}', '[1,2]'])(
  'ignores a broken saved watchlist: %s',
  async (saved) => {
    const store = createStore();
    await loadWatchlist(store, memoryStorage(saved));
    expect(store.getState().watchlist).toEqual([]);
  },
);
