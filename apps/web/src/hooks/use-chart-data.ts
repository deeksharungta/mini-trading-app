import {
  mixPrice,
  priceRange,
  rangeAt,
  secondsAt,
  zoomRanges,
  type PriceChartProps,
} from '@mini-trading/shared/client';
import { useMemo, useState } from 'react';
import { placeOfPrice, priceAt, timeAt, toPlaces, type ChartScale } from '@/lib/chart-scale';
import { useZoomProgress } from './use-zoom-progress';

export function useChartData(chart: PriceChartProps['chart'], livePrice: number) {
  const { line, seconds, labelSeconds, zoomLine, period, isZooming } = chart;
  const progress = useZoomProgress(period, isZooming);
  // Set when a period is chosen, so new prices don't restart a zoom.
  const [start, setStart] = useState(() => ({ now: Date.now() / 1000, period, livePrice }));
  if (start.period !== period) setStart({ ...start, period, livePrice });

  const ranges = useMemo(
    () => zoomLine && zoomRanges(zoomLine, start.livePrice, labelSeconds, seconds),
    [zoomLine, start.livePrice, labelSeconds, seconds],
  );

  return useMemo(() => {
    const scale: ChartScale = {
      now: start.now,
      end: line.at(-1)!.time,
      seconds: ranges ? secondsAt(labelSeconds, seconds, progress) : seconds,
      range: ranges ? rangeAt(ranges, progress) : priceRange(line, livePrice, seconds),
    };
    const points = zoomLine?.map((point) => ({
      time: point.time,
      price: mixPrice(point, progress),
    }));
    return {
      data: toPlaces(scale, points ?? line),
      value: placeOfPrice(scale, livePrice),
      toPrice: (place: number) => priceAt(scale, place),
      toTime: (place: number) => timeAt(scale, place),
    };
  }, [line, zoomLine, ranges, start, labelSeconds, seconds, livePrice, progress]);
}
