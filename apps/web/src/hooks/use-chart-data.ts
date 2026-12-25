import type { Period } from '@mini-trading/shared';
import {
  candleRoom,
  foldLine,
  mixPrice,
  mixRooms,
  MORPH,
  priceRange,
  rangeAt,
  secondsAt,
  useZoomRanges,
  withRoom,
  ZOOM,
  type PriceChartProps,
} from '@mini-trading/shared/client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { placeOfPrice, priceAt, timeAt, toPlaces, type ChartScale } from '@/lib/chart-scale';
import { isMotionReduced } from '../lib/is-motion-reduced';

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

// Goes from 0 to 1 during each zoom, slowly at the start and the end.
function useZoomProgress(period: Period, isZooming: boolean) {
  const [zoom, setZoom] = useState({ period, isZooming, progress: 0 });
  if (zoom.period !== period || zoom.isZooming !== isZooming) {
    setZoom({ period, isZooming, progress: 0 });
  }

  useEffect(() => {
    if (!isZooming) return;
    return runFrames(ZOOM.duration, (share) =>
      setZoom({ period, isZooming, progress: ZOOM.easing(share) }),
    );
  }, [period, isZooming]);

  return zoom.progress;
}

// 0 is the line and 1 is candles. Pressing the button halfway turns back from there.
function useMorph(isCandles: boolean) {
  const target = isCandles ? 1 : 0;
  const [morph, setMorph] = useState(target);
  const shown = useRef(target);

  useEffect(() => {
    const from = shown.current;
    if (from === target) return;
    return runFrames(MORPH.duration, (share) => {
      shown.current = from + (target - from) * MORPH.easing(share);
      setMorph(shown.current);
    });
  }, [target]);

  return morph;
}

// Goes from 0 to 1 over this time, and gives back a way to stop early.
function runFrames(time: number, onFrame: (share: number) => void) {
  let start: number | undefined;
  let frame = requestAnimationFrame(function step(now) {
    start ??= now;
    const share = isMotionReduced() ? 1 : Math.min((now - start) / time, 1);
    onFrame(share);
    if (share < 1) frame = requestAnimationFrame(step);
  });
  return () => cancelAnimationFrame(frame);
}
