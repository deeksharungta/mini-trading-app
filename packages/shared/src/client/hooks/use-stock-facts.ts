'use client';

import { useQueries } from '@tanstack/react-query';
import { DESCRIPTIONS } from '../../descriptions';
import { PERIODS } from '../../history';
import type { Stock } from '../../stocks';
import { changeOver, keyNumbers, performanceBars, yearRange } from '../lib/performance';
import { useHistoryQueries } from './use-history';
import { useQuote } from './use-prices';

export type StockFacts = ReturnType<typeof useStockFacts>;

// Shares its requests with the chart, which loads the same periods.
export function useStockFacts(stock: Stock) {
  const quote = useQuote(stock);
  const queriesFor = useHistoryQueries();
  const histories = useQueries({
    queries: PERIODS.map((period) => queriesFor(stock.symbol, period)),
  });
  const changes = PERIODS.map((period, index) => {
    const { data, isPending } = histories[index]!;
    return { period, isPending, change: changeOver(period, quote, data) };
  });
  const year = histories[PERIODS.indexOf('1Y')]!;
  return {
    description: DESCRIPTIONS[stock.symbol],
    numbers: keyNumbers(quote, stock.exchange, yearRange(year.data, quote)),
    isYearLoading: year.isPending,
    bars: performanceBars(changes),
  };
}
