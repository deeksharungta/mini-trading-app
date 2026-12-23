import { z } from 'zod';
import type { AppStore } from './store';
import { watchlistLoaded, watchlistReplaced } from './watchlist-slice';

const KEY = 'watchlist';
const savedSchema = z.array(z.string());
const parseSymbols = (saved: string | null) => savedSchema.parse(JSON.parse(saved ?? '[]'));

// The browser and the phone each pass in their own storage.
export interface DeviceStorage {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  // Only a browser has this, for changes made in another tab.
  onChange?(key: string, listener: (value: string | null) => void): () => void;
}

export async function loadWatchlist(store: AppStore, storage: DeviceStorage) {
  try {
    store.dispatch(watchlistLoaded(parseSymbols(await storage.getItem(KEY))));
  } catch {
    // Nothing usable was saved, so the watchlist starts empty.
  }
}

export function syncWatchlist(store: AppStore, storage: DeviceStorage) {
  let saved = store.getState().watchlist;
  const stopSaving = store.subscribe(() => {
    const { watchlist } = store.getState();
    if (watchlist === saved) return;
    saved = watchlist;
    storage.setItem(KEY, JSON.stringify(watchlist)).catch(() => {});
  });
  const stopListening = storage.onChange?.(KEY, (value) => {
    try {
      store.dispatch(watchlistReplaced(parseSymbols(value)));
    } catch {
      // Something unusable was saved, so this tab keeps its own watchlist.
    }
  });
  return () => {
    stopSaving();
    stopListening?.();
  };
}
