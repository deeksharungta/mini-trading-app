import { z } from 'zod';
import type { AppStore } from './store';
import { watchlistLoaded } from './watchlist-slice';

const KEY = 'watchlist';
const savedSchema = z.array(z.string());

// The browser and the phone each pass in their own storage.
export interface DeviceStorage {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
}

export async function loadWatchlist(store: AppStore, storage: DeviceStorage) {
  try {
    const saved = savedSchema.parse(JSON.parse((await storage.getItem(KEY)) ?? '[]'));
    store.dispatch(watchlistLoaded(saved));
  } catch {
    // Nothing usable was saved, so the watchlist starts empty.
  }
}

export function saveWatchlistChanges(store: AppStore, storage: DeviceStorage) {
  let saved = store.getState().watchlist;
  return store.subscribe(() => {
    const { watchlist } = store.getState();
    if (watchlist === saved) return;
    saved = watchlist;
    storage.setItem(KEY, JSON.stringify(watchlist)).catch(() => {});
  });
}
