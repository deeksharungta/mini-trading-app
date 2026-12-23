'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect, type ReactNode } from 'react';
import { Provider } from 'react-redux';
import { ServerUrlContext, useServerUrl } from './hooks/use-server-url';
import { useStocks } from './hooks/use-stocks';
import { startPriceFeed } from './server/price-feed';
import { loadWatchlist, saveWatchlistChanges, type DeviceStorage } from './store/saved-watchlist';
import { createStore } from './store/store';

// Next.js can't create these while rendering. Sharing them is safe, because a server never changes them.
const store = createStore();
const startState = store.getState();
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Without this, a request made while offline waits silently instead of showing an error.
      networkMode: 'always',
      // The line above turns this off.
      refetchOnReconnect: true,
      staleTime: 60_000,
      retry: 1,
    },
  },
});

interface AppProviderProps {
  serverUrl: string;
  storage: DeviceStorage;
  children: ReactNode;
}

export function AppProvider({ serverUrl, storage, children }: AppProviderProps) {
  useEffect(() => {
    loadWatchlist(store, storage);
    return saveWatchlistChanges(store, storage);
  }, [storage]);

  return (
    <ServerUrlContext value={serverUrl}>
      <Provider store={store} serverState={startState}>
        <QueryClientProvider client={queryClient}>
          <PriceFeed />
          {children}
        </QueryClientProvider>
      </Provider>
    </ServerUrlContext>
  );
}

function PriceFeed() {
  const serverUrl = useServerUrl();
  const { stocks } = useStocks();
  // As text, it stays the same when the list loads again with new prices.
  const symbols = stocks?.map((stock) => stock.symbol).join();

  useEffect(() => {
    if (!symbols) return;
    return startPriceFeed({ serverUrl, symbols: symbols.split(','), store, queryClient });
  }, [serverUrl, symbols]);

  return null;
}
