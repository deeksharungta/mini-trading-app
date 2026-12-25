import {
  mixPrice,
  priceRange,
  rangeAt,
  secondsAt,
  useZoomRanges,
  type PriceChartProps,
} from '@mini-trading/shared/client';
import { useMemo, useState } from 'react';
import { placeOfPrice, priceAt, timeAt, toPlaces, type ChartScale } from '@/lib/chart-scale';
import { useZoomProgress } from './use-zoom-progress';

export function useChartData(chart: PriceChartProps['chart'], livePrice: number) {
  const { line, seconds, labelSeconds, zoomLine, period, isZooming } = chart;
  const progress = useZoomProgress(period, isZooming);
  const [now] = useState(() => Date.now() / 1000);
  const ranges = useZoomRanges(chart, livePrice);

  return useMemo(() => {
    const scale: ChartScale = {
      now,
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
  }, [line, zoomLine, ranges, now, labelSeconds, seconds, livePrice, progress]);
}
