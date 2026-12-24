'use client';

import { useQueries, useQuery, type UseQueryResult } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { PERIODS, type HistoryPoint } from '../../history';
import type { Quote } from '../../stocks';
import { pairLines, periodChange, periodLines, ZOOM_TIME } from '../lib/chart';
import type { Change } from '../lib/format';
import { useHistoryQuery } from './use-history';
import { usePeriod } from './use-period';

// Leaves time to draw the zoom's last frame.
const SETTLE_TIME = ZOOM_TIME + 50;
const REFRESH_TIME = 60_000;

const combine = (histories: UseQueryResult<HistoryPoint[]>[]) => ({
  histories,
  lines: periodLines(histories.map(({ data }) => data ?? [])),
});

export function useChart(quote: Quote) {
  const { period } = usePeriod();
  const historyQuery = useHistoryQuery(quote.symbol);
  // The time labels keep the old period's format until they have faded out.
  const [shown, setShown] = useState({ period, labelPeriod: period, isZooming: false });
  const { histories, lines } = useQueries({ queries: PERIODS.map(historyQuery), combine });
  // On its own, so choosing a period that failed or is out of date loads it again.
  const selected = useQuery({ ...historyQuery(period), refetchInterval: REFRESH_TIME });
  // The last period stays on screen until the new one has loaded and any zoom has finished.
  if (selected.data && shown.period !== period && !shown.isZooming) {
    setShown({ ...shown, period, isZooming: true });
  }

  useEffect(() => {
    if (!shown.isZooming) return;
    const settled = { ...shown, labelPeriod: shown.period, isZooming: false };
    const timer = setTimeout(() => setShown(settled), SETTLE_TIME);
    return () => clearTimeout(timer);
  }, [shown]);

  const line = lines[PERIODS.indexOf(shown.period)]!;
  const labelLine = lines[PERIODS.indexOf(shown.labelPeriod)]!;
  // Without this, the line would jump from one level of detail to the other.
  const zoomLine = useMemo(
    () => (shown.isZooming ? pairLines(labelLine, line) : undefined),
    [shown.isZooming, labelLine, line],
  );

  const points = histories[PERIODS.indexOf(shown.period)]!.data;
  return {
    ...shown,
    line,
    labelLine,
    zoomLine,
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
