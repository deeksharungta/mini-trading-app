'use client';

import { useQuery } from '@tanstack/react-query';
import type { Period } from '../../history';
import { historiesQuery, historyQuery } from '../server/queries';
import { usePriceSource } from './use-prices';
import { useServerUrl } from './use-server-url';

export function useHistoryQueries() {
  const serverUrl = useServerUrl();
  const source = usePriceSource();
  return (symbol: string, period: Period) => historyQuery(serverUrl, source, symbol, period);
}

export function useHistories(period: Period) {
  const query = historiesQuery(useServerUrl(), usePriceSource(), period);
  return useQuery({ ...query, refetchInterval: 5 * 60_000 });
}

// For rows in a list, which share one request.
export function useListHistory(symbol: string, period: Period) {
  const { data, isPending } = useHistories(period);
  return { points: data?.[symbol], isPending };
}
