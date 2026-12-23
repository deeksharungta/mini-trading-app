'use client';

import { useQuery } from '@tanstack/react-query';
import { useSyncExternalStore } from 'react';
import { fetchStocks } from '../server/requests';
import { useServerUrl } from './use-server-url';

// False only while the browser takes over the server's HTML, which was made without any data.
const useIsHydrated = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

export function useStocks() {
  const isHydrated = useIsHydrated();
  const serverUrl = useServerUrl();
  const { data, isError, refetch } = useQuery({
    queryKey: ['stocks'],
    queryFn: () => fetchStocks(serverUrl),
  });
  const shown = isHydrated ? data : undefined;
  return { stocks: shown?.stocks, source: shown?.source, isError, refetch };
}
