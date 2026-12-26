'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { useEffect, useState, type ReactNode } from 'react';
import { Provider } from 'react-redux';
import { ServerUrlContext, useServerUrl } from './hooks/use-server-url';
import { useStocks } from './hooks/use-stocks';
import { startPriceFeed } from './server/price-feed';
import { createQueryClient } from './server/queries';
import { sendEvents, sendLoadErrors, type Analytics } from './store/analytics';
import { loadLists, syncLists, type DeviceStorage } from './store/saved-lists';
import { createStore } from './store/store';

// Next.js can't create these while rendering. Sharing them is safe, because a server never changes them.
const store = createStore();
const startState = store.getState();
const queryClient = createQueryClient();

interface AppProviderProps {
  serverUrl: string;
  storage: DeviceStorage;
  analytics?: Analytics;
  // Saves the page from moving when the watchlist arrives. A website can't wait, because its server has no lists.
  waitForLists?: boolean;
  children: ReactNode;
}

export function AppProvider({
  serverUrl,
  storage,
  analytics,
  waitForLists = false,
  children,
}: AppProviderProps) {
  const [areListsLoaded, setAreListsLoaded] = useState(false);

  useEffect(() => {
    loadLists(store, storage).then(() => setAreListsLoaded(true));
    return syncLists(store, storage);
  }, [storage]);

  useEffect(() => analytics && sendEvents(store, analytics), [analytics]);
  useEffect(() => analytics && sendLoadErrors(queryClient, analytics), [analytics]);

  return (
    <ServerUrlContext value={serverUrl}>
      <Provider store={store} serverState={startState}>
        <QueryClientProvider client={queryClient}>
          <PriceFeed />
          {(areListsLoaded || !waitForLists) && children}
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
