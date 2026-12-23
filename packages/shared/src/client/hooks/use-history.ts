'use client';

import { useQuery } from '@tanstack/react-query';
import type { Period } from '../../history';
import { historyQuery } from '../server/queries';
import { usePriceSource } from './use-prices';
import { useServerUrl } from './use-server-url';

export function useHistoryQuery(symbol: string) {
  const serverUrl = useServerUrl();
  const source = usePriceSource();
  return (period: Period) => historyQuery(serverUrl, source, symbol, period);
}

export function useDayHistory(symbol: string) {
  const queryFor = useHistoryQuery(symbol);
  return useQuery({ ...queryFor('1D'), refetchInterval: 5 * 60_000 });
}
