'use client';

import { useQueries, useQuery } from '@tanstack/react-query';
import { COMPANIES } from '../../companies';
import { PERIODS } from '../../history';
import type { DetailsResponse } from '../../details';
import type { Stock } from '../../stocks';
import { companyFacts, keyNumbers } from '../lib/key-numbers';
import { changeOver, performanceBars, yearRange } from '../lib/performance';
import { fetchDetails } from '../server/requests';
import { useHistoryQueries } from './use-history';
import { useQuote } from './use-prices';
import { useServerUrl } from './use-server-url';

const DETAILS_MAX_AGE_MS = 10 * 60_000;

export type StockFacts = ReturnType<typeof useStockFacts>;

// Shares its requests with the chart, which loads the same periods.
// The website's server sends the first details with the page.
export function useStockFacts(stock: Stock, firstDetails?: DetailsResponse) {
  const quote = useQuote(stock);
  const serverUrl = useServerUrl();
  // The page works without these, so they are left out until they arrive.
  const { data: details } = useQuery({
    queryKey: ['details', stock.symbol],
    queryFn: () => fetchDetails(serverUrl, stock.symbol),
    initialData: firstDetails,
    staleTime: DETAILS_MAX_AGE_MS,
  });
  const company = COMPANIES[stock.symbol];
  const queriesFor = useHistoryQueries();
  const histories = useQueries({
    queries: PERIODS.map((period) => queriesFor(stock.symbol, period)),
  });
  const changes = PERIODS.map((period, index) => {
    const { data, isPending } = histories[index]!;
    return { period, isPending, change: changeOver(period, quote, data) };
  });
  const day = histories[PERIODS.indexOf('1D')]!;
  const year = histories[PERIODS.indexOf('1Y')]!;
  return {
    description: company?.description,
    companyFacts: company ? companyFacts(company) : [],
    news: details?.news ?? [],
    numbers: keyNumbers({
      quote,
      exchange: stock.exchange,
      open: day.data?.[0]?.open,
      pastYear: yearRange(year.data, quote),
      volume: details?.volume,
      beta: details?.beta,
      metrics: details?.metrics,
    }),
    areNumbersLoading: day.isPending || year.isPending,
    bars: performanceBars(changes),
  };
}
