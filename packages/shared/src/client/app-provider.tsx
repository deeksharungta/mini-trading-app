'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect, type ReactNode } from 'react';
import { Provider } from 'react-redux';
import { followPrices } from './dummy/server';
import { connectionChanged, pricesReceived } from './store/prices-slice';
import { loadWatchlist, saveWatchlistChanges, type DeviceStorage } from './store/saved-watchlist';
import { createStore } from './store/store';

// Next.js can't create these while rendering. Sharing them is safe, because a server never changes them.
const store = createStore();
const startState = store.getState();
const queryClient = new QueryClient({
  // Without networkMode, a request made while offline waits silently instead of showing an error.
  defaultOptions: { queries: { networkMode: 'always', staleTime: 60_000 } },
});

interface AppProviderProps {
  storage: DeviceStorage;
  children: ReactNode;
}

export function AppProvider({ storage, children }: AppProviderProps) {
  useEffect(() => {
    loadWatchlist(store, storage);
    return saveWatchlistChanges(store, storage);
  }, [storage]);

  useEffect(
    () =>
      followPrices((update) => {
        store.dispatch(connectionChanged('connected'));
        store.dispatch(pricesReceived(update));
      }),
    [],
  );

  return (
    <Provider store={store} serverState={startState}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </Provider>
  );
}
