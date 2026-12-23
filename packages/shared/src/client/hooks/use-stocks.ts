'use client';

import { useQuery } from '@tanstack/react-query';
import { useSyncExternalStore } from 'react';
import { fetchStocks } from '../dummy/server';

// False only while the browser takes over the server's HTML, which was made without any data.
const useIsHydrated = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

export function useStocks() {
  const isHydrated = useIsHydrated();
  const { data, isError, refetch } = useQuery({ queryKey: ['stocks'], queryFn: fetchStocks });
  const shown = isHydrated ? data : undefined;
  return { stocks: shown?.stocks, source: shown?.source, isError, refetch };
}
