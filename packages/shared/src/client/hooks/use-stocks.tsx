'use client';

import { useQuery } from '@tanstack/react-query';
import { createContext, useContext, useSyncExternalStore, type PropsWithChildren } from 'react';
import type { Stock, StocksResponse } from '../../stocks';
import { fetchStocks } from '../server/requests';
import { useServerUrl } from './use-server-url';

const FirstStocksContext = createContext<StocksResponse | undefined>(undefined);

// Shows stocks that came with the page, until the app has loaded its own.
export function FirstStocks({ value, children }: PropsWithChildren<{ value?: StocksResponse }>) {
  return <FirstStocksContext value={value}>{children}</FirstStocksContext>;
}

// False only while the browser takes over the server's HTML. Both have to show the same thing then.
const useIsHydrated = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

export function useStocks() {
  const isHydrated = useIsHydrated();
  const serverUrl = useServerUrl();
  const first = useContext(FirstStocksContext);
  const { data, isError, refetch } = useQuery({
    queryKey: ['stocks'],
    queryFn: () => fetchStocks(serverUrl),
  });
  const shown = (isHydrated ? data : undefined) ?? first;
  return {
    stocks: shown?.stocks,
    // Charts need this to load, so they also wait for the browser to take over.
    source: isHydrated ? shown?.source : undefined,
    problem: listProblem(shown?.stocks, isError, refetch),
    isError,
    refetch,
  };
}

// The message to show in place of the list.
function listProblem(stocks: Stock[] | undefined, isError: boolean, refetch: () => void) {
  if (!stocks) {
    return isError ? { title: "Couldn't load stocks", button: { onPress: refetch } } : undefined;
  }
  if (stocks.length) return undefined;
  return { title: 'No stocks to show', text: 'They will appear here when they are available.' };
}
