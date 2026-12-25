'use client';

import { useQuery } from '@tanstack/react-query';
import type { Period } from '../../history';
import { historyQuery } from '../server/queries';
import { usePriceSource } from './use-prices';
import { useServerUrl } from './use-server-url';

export function useHistoryQueries() {
  const serverUrl = useServerUrl();
  const source = usePriceSource();
  return (symbol: string, period: Period) => historyQuery(serverUrl, source, symbol, period);
}

export function useHistory(symbol: string, period: Period) {
  const queriesFor = useHistoryQueries();
  return useQuery({ ...queriesFor(symbol, period), refetchInterval: 5 * 60_000 });
}
