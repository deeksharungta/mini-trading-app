'use client';

import { queryOptions, useQuery } from '@tanstack/react-query';
import type { Period } from '../../history';
import { fetchHistory } from '../dummy/server';

export const historyQuery = (symbol: string, period: Period) =>
  queryOptions({
    queryKey: ['history', symbol, period],
    queryFn: () => fetchHistory(symbol, period),
    select: (response) => response.points,
  });

export const useDayHistory = (symbol: string) =>
  useQuery({ ...historyQuery(symbol, '1D'), refetchInterval: 5 * 60_000 });
