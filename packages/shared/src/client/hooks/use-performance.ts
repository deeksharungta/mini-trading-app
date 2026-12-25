'use client';

import { useQueries } from '@tanstack/react-query';
import { PERIODS } from '../../history';
import type { Quote } from '../../stocks';
import { changeOver, yearRange } from '../lib/performance';
import { useHistoryQueries } from './use-history';

// Shares its requests with the chart, which loads the same periods.
export function usePerformance(quote: Quote) {
  const queriesFor = useHistoryQueries();
  const histories = useQueries({
    queries: PERIODS.map((period) => queriesFor(quote.symbol, period)),
  });
  const changes = PERIODS.map((period, index) => {
    const { data, isPending } = histories[index]!;
    return { period, isPending, change: changeOver(period, quote, data) };
  });
  return { changes, pastYear: yearRange(histories[PERIODS.indexOf('1Y')]!.data, quote) };
}
