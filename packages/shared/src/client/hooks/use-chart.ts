'use client';

import { useQueries } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { PERIODS } from '../../history';
import type { Quote } from '../../stocks';
import { joinHistories, periodChange } from '../lib/chart';
import { useHistoryQuery } from './use-history';
import { usePeriod } from './use-period';

const ZOOM_TIME = 800;

export function useChart(quote: Quote) {
  const { period } = usePeriod();
  const historyQuery = useHistoryQuery(quote.symbol);
  const [shown, setShown] = useState({ period, isZooming: false });
  const histories = useQueries({
    queries: PERIODS.map((item) => ({
      ...historyQuery(item),
      enabled: item === period,
      refetchInterval: 60_000,
    })),
  });
  const selected = histories[PERIODS.indexOf(period)]!;
  // The last period stays on screen until the new one has loaded. Then the chart zooms to it.
  if (selected.data && shown.period !== period) setShown({ period, isZooming: true });

  useEffect(() => {
    if (!shown.isZooming) return;
    const timer = setTimeout(() => setShown({ ...shown, isZooming: false }), ZOOM_TIME);
    return () => clearTimeout(timer);
  }, [shown]);

  const points = histories[PERIODS.indexOf(shown.period)]!.data;
  return {
    period: shown.period,
    points,
    change: periodChange(shown.period, quote, points),
    // A zoom passes through several periods, so it needs all of them joined together.
    line: shown.isZooming ? joinHistories(histories.map(({ data }) => data ?? [])) : (points ?? []),
    hasFailed: selected.isError && !selected.data,
    retry: selected.refetch,
  };
}
