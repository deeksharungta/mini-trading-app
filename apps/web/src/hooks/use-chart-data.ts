import type { Period } from '@mini-trading/shared';
import {
  mixPrice,
  priceRange,
  rangeAt,
  secondsAt,
  windowSeconds,
  zoomRanges,
  type PriceChartProps,
} from '@mini-trading/shared/client';
import { useMemo, useState } from 'react';
import {
  CUT_OFF,
  placeOfPrice,
  priceAt,
  timeAt,
  toFixedPlaces,
  toPlaces,
  type ChartScale,
} from '@/lib/chart-scale';
import { useZoomProgress } from './use-zoom-progress';

const shownSeconds = (period: Period) => windowSeconds(period, CUT_OFF) * (1 - CUT_OFF);

export function useChartData(chart: PriceChartProps['chart'], livePrice: number) {
  const { line, zoomLine, period, labelPeriod, isZooming } = chart;
  const progress = useZoomProgress(period, isZooming);
  // Set when a period is chosen. Liveline makes room by itself if the live price leaves this range.
  const [start, setStart] = useState(() => ({
    now: Date.now() / 1000,
    period,
    livePrice,
    range: priceRange(line, livePrice, period, CUT_OFF),
  }));
  if (start.period !== period) {
    setStart({
      ...start,
      period,
      livePrice,
      range: priceRange(line, livePrice, period, CUT_OFF),
    });
  }

  const ranges = useMemo(
    () =>
      zoomLine &&
      zoomRanges(zoomLine, start.livePrice, shownSeconds(labelPeriod), shownSeconds(period)),
    [zoomLine, start.livePrice, labelPeriod, period],
  );

  return useMemo(() => {
    const scale: ChartScale = {
      now: start.now,
      end: line.at(-1)!.time,
      seconds: ranges
        ? secondsAt(shownSeconds(labelPeriod), shownSeconds(period), progress)
        : shownSeconds(period),
      range: ranges ? rangeAt(ranges, progress) : start.range,
    };
    const points = zoomLine?.map((point) => ({
      time: point.time,
      price: mixPrice(point, progress),
    }));
    return {
      data: points ? toFixedPlaces(scale, points) : toPlaces(scale, line),
      value: placeOfPrice(scale, livePrice),
      toPrice: (place: number) => priceAt(scale, place),
      toTime: (place: number) => timeAt(scale, place),
    };
  }, [line, zoomLine, ranges, start, labelPeriod, period, livePrice, progress]);
}
