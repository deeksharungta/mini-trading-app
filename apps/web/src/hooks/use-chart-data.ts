import {
  candleRoom,
  foldLine,
  mixPrice,
  mixRooms,
  priceRange,
  rangeAt,
  secondsAt,
  useZoomRanges,
  withRoom,
  type PriceChartProps,
} from '@mini-trading/shared/client';
import { useMemo, useState } from 'react';
import { placeOfPrice, priceAt, timeAt, toPlaces, type ChartScale } from '@/lib/chart-scale';
import { useMorph } from './use-morph';
import { useZoomProgress } from './use-zoom-progress';

export function useChartData(chart: PriceChartProps['chart'], livePrice: number) {
  const {
    line,
    seconds,
    labelLine,
    labelSeconds,
    zoomLine,
    candles,
    labelCandles,
    period,
    isZooming,
  } = chart;
  const progress = useZoomProgress(period, isZooming);
  const morph = useMorph(chart.isCandles);
  const [now] = useState(() => Date.now() / 1000);
  const ranges = useZoomRanges(chart, livePrice);
  const isFolding = morph > 0;
  const foldedLine = useMemo(
    () => (isFolding ? foldLine(line, seconds, candles) : undefined),
    [isFolding, line, seconds, candles],
  );

  return useMemo(() => {
    const lineRange = ranges ? rangeAt(ranges, progress) : priceRange(line, livePrice, seconds);
    const newRoom = candleRoom(candles, line, seconds, livePrice);
    const room = isZooming
      ? mixRooms(candleRoom(labelCandles, labelLine, labelSeconds, livePrice), newRoom, progress)
      : newRoom;
    const scale: ChartScale = {
      now,
      end: line.at(-1)!.time,
      seconds: ranges ? secondsAt(labelSeconds, seconds, progress) : seconds,
      range: withRoom(lineRange, room),
    };
    const share = zoomLine ? progress : morph;
    const points = (zoomLine ?? foldedLine)?.map((point) => ({
      time: point.time,
      price: mixPrice(point, share),
    }));
    return {
      data: toPlaces(scale, points ?? line),
      value: placeOfPrice(scale, livePrice),
      range: scale.range,
      progress: isZooming ? progress : 1,
      morph,
      toPrice: (place: number) => priceAt(scale, place),
      toTime: (place: number) => timeAt(scale, place),
      // How far across the chart it is, from 0 to 1.
      toShare: (place: number) => 1 - (scale.end - timeAt(scale, place)) / 1000 / scale.seconds,
    };
  }, [
    line,
    zoomLine,
    foldedLine,
    ranges,
    now,
    labelLine,
    labelSeconds,
    seconds,
    candles,
    labelCandles,
    livePrice,
    progress,
    morph,
    isZooming,
  ]);
}
