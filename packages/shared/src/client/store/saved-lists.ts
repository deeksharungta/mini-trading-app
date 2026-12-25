import { z } from 'zod';
import { searchesLoaded, searchesReplaced } from './recent-searches-slice';
import type { AppStore } from './store';
import { watchlistLoaded, watchlistReplaced } from './watchlist-slice';

const savedSchema = z.array(z.string());
const parseSymbols = (saved: string) => savedSchema.parse(JSON.parse(saved));

const LISTS = {
  watchlist: { loaded: watchlistLoaded, replaced: watchlistReplaced },
  recentSearches: { loaded: searchesLoaded, replaced: searchesReplaced },
};
const KEYS = Object.keys(LISTS) as (keyof typeof LISTS)[];

// The browser and the phone each pass in their own storage.
export interface DeviceStorage {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  // Only a browser has this, for changes made in another tab.
  onChange?(key: string, listener: (value: string | null) => void): () => void;
}

export const loadLists = (store: AppStore, storage: DeviceStorage) =>
  Promise.all(
    KEYS.map(async (key) => {
      try {
        const saved = await storage.getItem(key);
        if (saved) store.dispatch(LISTS[key].loaded(parseSymbols(saved)));
      } catch {
        // Nothing usable was saved, so the list starts empty.
      }
    }),
  );

export function syncLists(store: AppStore, storage: DeviceStorage) {
  const stops = KEYS.map((key) => syncList(key, store, storage));
  return () => stops.forEach((stop) => stop());
}

function syncList(key: keyof typeof LISTS, store: AppStore, storage: DeviceStorage) {
  let saved = store.getState()[key];
  const stopSaving = store.subscribe(() => {
    const list = store.getState()[key];
    if (list === saved) return;
    saved = list;
    storage.setItem(key, JSON.stringify(list)).catch(() => {});
  });
  const stopListening = storage.onChange?.(key, (value) => {
    try {
      store.dispatch(LISTS[key].replaced(parseSymbols(value ?? '[]')));
    } catch {
      // Something unusable was saved, so this tab keeps its own list.
    }
  });
  return () => {
    stopSaving();
    stopListening?.();
  };
}
