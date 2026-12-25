'use client';

import { useQuery } from '@tanstack/react-query';
import { PERIODS, type Period } from '../../history';
import { historiesQuery, historyQuery } from '../server/queries';
import { usePriceSource } from './use-prices';
import { useServerUrl } from './use-server-url';

export function useHistoryQueries(symbol: string) {
  const serverUrl = useServerUrl();
  const source = usePriceSource();
  return PERIODS.map((period) => historyQuery(serverUrl, source, symbol, period));
}

export function useHistories(period: Period) {
  const query = historiesQuery(useServerUrl(), usePriceSource(), period);
  return useQuery({ ...query, refetchInterval: 5 * 60_000 });
}

export function useListHistory(symbol: string, period: Period) {
  const { data, isPending } = useHistories(period);
  return { points: data?.[symbol], isPending };
}
