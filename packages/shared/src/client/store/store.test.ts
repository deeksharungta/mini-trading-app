import { expect, test, vi } from 'vitest';
import type { Quote } from '../../stocks';
import { pricesReceived } from './prices-slice';
import { searchesReplaced, stockSearched } from './recent-searches-slice';
import { watchToggled } from './watchlist-slice';
import { loadLists, syncLists, type DeviceStorage } from './saved-lists';
import { createStore } from './store';

const quote = (symbol: string, price: number): Quote => ({
  symbol,
  price,
  previousClose: 100,
  high: 120,
  low: 90,
});

function memoryStorage(saved: string | null = null) {
  const keys = saved === null ? [] : ['watchlist', 'recentSearches'];
  const items = new Map(keys.map((key) => [key, saved!]));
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
  syncLists(first, storage);
  first.dispatch(watchToggled('NVDA'));

  const next = createStore();
  await loadLists(next, storage);
  expect(next.getState().watchlist).toEqual(['NVDA']);
});

test('remembers the last five stocks searched for, newest first', async () => {
  const storage = memoryStorage();
  const first = createStore();
  syncLists(first, storage);
  for (const symbol of ['AAPL', 'MSFT', 'KO', 'V', 'BA', 'NKE', 'KO']) {
    first.dispatch(stockSearched(symbol));
  }

  const next = createStore();
  next.dispatch(stockSearched('DIS'));
  await loadLists(next, storage);
  expect(next.getState().recentSearches).toEqual(['DIS', 'KO', 'NKE', 'BA', 'V']);
});

test('cleared recent searches stay cleared', async () => {
  const storage = memoryStorage('["AAPL","KO"]');
  const first = createStore();
  syncLists(first, storage);
  await loadLists(first, storage);
  expect(first.getState().recentSearches).toEqual(['AAPL', 'KO']);
  first.dispatch(searchesReplaced([]));

  const next = createStore();
  await loadLists(next, storage);
  expect(next.getState().recentSearches).toEqual([]);
});

test('leaves the saved watchlist alone when it cannot be read', async () => {
  const storage = memoryStorage('["NVDA"]');
  const store = createStore();
  syncLists(store, storage);
  await loadLists(store, { ...storage, getItem: () => Promise.reject(new Error('locked')) });
  expect(storage.items.get('watchlist')).toBe('["NVDA"]');
});

test('follows a change made in another tab', () => {
  let changeInOtherTab = (_: string | null) => {};
  const stopListening = vi.fn();
  const storage: DeviceStorage = {
    ...memoryStorage(),
    onChange: (key, listener) => {
      if (key !== 'watchlist') return () => {};
      changeInOtherTab = listener;
      return stopListening;
    },
  };
  const store = createStore();
  const stop = syncLists(store, storage);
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
  const loading = loadLists(store, memoryStorage('["NVDA","KO"]'));
  store.dispatch(watchToggled('AAPL'));
  await loading;
  expect(store.getState().watchlist).toEqual(['NVDA', 'KO', 'AAPL']);
});

test.each(['not json', '{"a":1}', '[1,2]'])('ignores broken saved lists: %s', async (saved) => {
  const store = createStore();
  await loadLists(store, memoryStorage(saved));
  expect(store.getState().watchlist).toEqual([]);
  expect(store.getState().recentSearches).toEqual([]);
});
