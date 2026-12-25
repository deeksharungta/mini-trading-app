'use client';

import { useQueries, useQuery, type UseQueryResult } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { PERIODS, type HistoryPoint, type Period } from '../../history';
import type { Quote } from '../../stocks';
import { candleRange, periodCandles, withLivePrice, type PeriodCandles } from '../lib/candles';
import { roomFor } from '../lib/candle-room';
import { zoomSteps } from '../lib/candle-zoom';
import { pairLines, periodChange, showPeriod, type ShownPeriod } from '../lib/chart';
import { periodLines, thinOut, type ChartPoint } from '../lib/chart-time';
import type { Change } from '../lib/format';
import { priceLabels, priceRange, type PriceRange } from '../lib/price-labels';
import { MORPH, ZOOM } from '../lib/timings';
import { useChartType } from './use-chart-type';
import { useHistoryQueries } from './use-history';
import { usePeriod } from './use-period';
import { usePriceSource } from './use-prices';

// Leaves time to draw the zoom's last frame.
const SETTLE_TIME = ZOOM.duration + 50;
const REFRESH_TIME = 60_000;

// Narrow charts need less detail, or the line looks like a thick band.
const WIDE_CHART = { mostPoints: Infinity, mostCandles: 60 };

export function useChart(quote: Quote, { mostPoints, mostCandles } = WIDE_CHART) {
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
    (histories: UseQueryResult<HistoryPoint[]>[]) => {
      const lines = periodLines(
        histories.map(({ data }) => thinOut(data ?? [], mostPoints)),
        isLive,
      );
      const candles = histories.map(({ data }, index) =>
        periodCandles(data ?? [], lines[index]!, mostCandles),
      );
      return { histories, lines, candles };
    },
    [isLive, mostPoints, mostCandles],
  );
  const { histories, lines, candles } = useQueries({ queries: PERIODS.map(historyQuery), combine });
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

  const { isCandles } = useChartType();
  const [settledType, setSettledType] = useState(isCandles);
  useEffect(() => {
    const timer = setTimeout(() => setSettledType(isCandles), MORPH.duration);
    return () => clearTimeout(timer);
  }, [isCandles]);

  const { line, seconds } = lines[PERIODS.indexOf(shown.period)]!;
  const { line: labelLine, seconds: labelSeconds } = lines[PERIODS.indexOf(shown.labelPeriod)]!;
  // Without this, the line would jump from one level of detail to the other.
  const zoomLine = useMemo(
    () => (shown.isZooming ? pairLines(labelLine, line) : undefined),
    [shown.isZooming, labelLine, line],
  );

  const candleZoom = useMemo(() => {
    const [from, to] = [PERIODS.indexOf(shown.labelPeriod), PERIODS.indexOf(shown.period)];
    const passed = candles.slice(Math.min(from, to), Math.max(from, to) + 1);
    return { steps: zoomSteps(passed), from: candles[from]!, to: candles[to]! };
  }, [candles, shown]);

  const points = histories[PERIODS.indexOf(shown.period)]!.data;
  const change = periodChange(shown.period, quote, points);
  return {
    ...shown,
    line,
    seconds,
    labelLine,
    labelSeconds,
    zoomLine,
    candles: candles[PERIODS.indexOf(shown.period)]!,
    labelCandles: candles[PERIODS.indexOf(shown.labelPeriod)]!,
    candleZoom,
    isCandles,
    isMorphing: settledType !== isCandles,
    change,
    problem: chartProblem(selected, points && !change),
  };
}

// The message to show in place of the chart.
function chartProblem({ isError, data, refetch }: UseQueryResult, isEmpty?: boolean) {
  if (isError && !data) return { title: "Couldn't load the chart", button: { onPress: refetch } };
  if (isEmpty) return { title: 'No prices for this period', text: 'Try another one.' };
  return undefined;
}

export interface PriceChartProps {
  name: string;
  quote: Quote;
  chart: ReturnType<typeof useChart>;
  change: Change;
}

// The candles are taller than the line, because they also show each high and low.
const candlePrices = (candles: PeriodCandles, livePrice: number): PriceRange =>
  candleRange(withLivePrice(candles, livePrice));

// How much more height the candles need than their line.
export const candleRoom = (
  candles: PeriodCandles,
  line: ChartPoint[],
  seconds: number,
  livePrice: number,
) => roomFor(priceRange(line, livePrice, seconds), candlePrices(candles, livePrice));

export const chartPriceLabels = ({ labelCandles }: PriceChartProps['chart'], livePrice: number) =>
  priceLabels(candlePrices(labelCandles, livePrice), livePrice);
