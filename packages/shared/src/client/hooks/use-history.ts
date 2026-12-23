'use client';

import { queryOptions, skipToken, useQuery } from '@tanstack/react-query';
import type { Period } from '../../history';
import { fetchHistory } from '../server/requests';
import { usePriceSource } from './use-prices';
import { useServerUrl } from './use-server-url';

// The source is part of the key, so a chart never mixes real and simulated prices.
export function useHistoryQuery(symbol: string) {
  const serverUrl = useServerUrl();
  const source = usePriceSource();
  return (period: Period) =>
    queryOptions({
      queryKey: ['history', source, symbol, period],
      queryFn: source ? () => fetchHistory(serverUrl, source, symbol, period) : skipToken,
      select: (response) => response.points,
    });
}

export function useDayHistory(symbol: string) {
  const historyQuery = useHistoryQuery(symbol);
  return useQuery({ ...historyQuery('1D'), refetchInterval: 5 * 60_000 });
}
