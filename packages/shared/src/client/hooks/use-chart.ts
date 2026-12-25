'use client';

import { useQueries, useQuery, type UseQueryResult } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { PERIODS, type HistoryPoint, type Period } from '../../history';
import type { Quote } from '../../stocks';
import { pairLines, periodChange, showPeriod, ZOOM_TIME, type ShownPeriod } from '../lib/chart';
import { periodLines, thinOut } from '../lib/chart-time';
import type { Change } from '../lib/format';
import { useHistoryQueries } from './use-history';
import { usePeriod } from './use-period';
import { usePriceSource } from './use-prices';

// Leaves time to draw the zoom's last frame.
const SETTLE_TIME = ZOOM_TIME + 50;
const REFRESH_TIME = 60_000;

// Narrow charts need fewer points, or the line looks like a thick band.
export function useChart(quote: Quote, mostPoints = Infinity) {
  const { period } = usePeriod();
  const queriesFor = useHistoryQueries();
  const historyQuery = (option: Period) => queriesFor(quote.symbol, option);
  // Simulated prices never stop, so only real ones have closed hours to leave out.
  const isLive = usePriceSource() === 'live';
  const [shown, setShown] = useState<ShownPeriod>({
    period,
    labelPeriod: period,
    isZooming: false,
  });
  const combine = useCallback(
    (histories: UseQueryResult<HistoryPoint[]>[]) => ({
      histories,
      lines: periodLines(
        histories.map(({ data }) => thinOut(data ?? [], mostPoints)),
        isLive,
      ),
    }),
    [isLive, mostPoints],
  );
  const { histories, lines } = useQueries({ queries: PERIODS.map(historyQuery), combine });
  // On its own, so choosing a period that failed or is out of date loads it again.
  const selected = useQuery({ ...historyQuery(period), refetchInterval: REFRESH_TIME });
  const loaded = histories.map(({ data }) => data);
  const next = showPeriod(shown, period, loaded);
  if (next !== shown) setShown(next);

  useEffect(() => {
    if (!shown.isZooming) return;
    const settled = { ...shown, labelPeriod: shown.period, isZooming: false };
    const timer = setTimeout(() => setShown(settled), SETTLE_TIME);
    return () => clearTimeout(timer);
  }, [shown]);

  const { line, seconds } = lines[PERIODS.indexOf(shown.period)]!;
  const { line: labelLine, seconds: labelSeconds } = lines[PERIODS.indexOf(shown.labelPeriod)]!;
  // Without this, the line would jump from one level of detail to the other.
  const zoomLine = useMemo(
    () => (shown.isZooming ? pairLines(labelLine, line) : undefined),
    [shown.isZooming, labelLine, line],
  );

  const points = histories[PERIODS.indexOf(shown.period)]!.data;
  return {
    ...shown,
    line,
    seconds,
    labelLine,
    labelSeconds,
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
