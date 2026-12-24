'use client';

import { useQueries, type UseQueryResult } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { PERIODS, type HistoryPoint } from '../../history';
import type { Quote } from '../../stocks';
import { joinHistories, periodChange } from '../lib/chart';
import type { Change } from '../lib/format';
import { useHistoryQuery } from './use-history';
import { usePeriod } from './use-period';

const ZOOM_TIME = 800;
const REFRESH_TIME = 60_000;

// Every period shows a part of the same line, so the line never changes shape when a zoom stops.
const combine = (histories: UseQueryResult<HistoryPoint[]>[]) => ({
  histories,
  line: joinHistories(histories.map(({ data }) => data ?? [])),
});

export function useChart(quote: Quote) {
  const { period } = usePeriod();
  const historyQuery = useHistoryQuery(quote.symbol);
  // The time labels keep the old period's format until they have faded out.
  const [shown, setShown] = useState({ period, labelPeriod: period, isZooming: false });
  const { histories, line } = useQueries({
    queries: PERIODS.map((item) => ({
      ...historyQuery(item),
      // The newest part of the line comes from 1D, whichever period is chosen.
      refetchInterval: item === '1D' || item === period ? REFRESH_TIME : false,
    })),
    combine,
  });
  const selected = histories[PERIODS.indexOf(period)]!;
  // The last period stays on screen until the new one has loaded. Then the chart zooms to it.
  if (selected.data && shown.period !== period) {
    setShown({ ...shown, period, isZooming: true });
  }

  useEffect(() => {
    if (!shown.isZooming) return;
    const settled = { ...shown, labelPeriod: shown.period, isZooming: false };
    const timer = setTimeout(() => setShown(settled), ZOOM_TIME);
    return () => clearTimeout(timer);
  }, [shown]);

  const points = histories[PERIODS.indexOf(shown.period)]!.data;
  return {
    ...shown,
    line,
    points,
    change: periodChange(shown.period, quote, points),
    hasFailed: selected.isError && !selected.data,
    retry: selected.refetch,
  };
}

export interface PriceChartProps {
  name: string;
  quote: Quote;
  chart: ReturnType<typeof useChart>;
  change: Change;
}
