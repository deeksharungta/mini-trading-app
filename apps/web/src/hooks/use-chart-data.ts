import type { Period } from '@mini-trading/shared';
import {
  mixPrice,
  mixRanges,
  rangeAt,
  windowSeconds,
  ZOOM_TIME,
  zoomRanges,
  type PriceChartProps,
  type PriceRange,
  type ZoomPoint,
} from '@mini-trading/shared/client';
import { useEffect, useMemo, useState } from 'react';
import { isMotionReduced } from '@/lib/is-motion-reduced';

// Liveline hides this much of the start.
export const CUT_OFF = 0.05;

const shownSeconds = (period: Period) => windowSeconds(period, CUT_OFF) * (1 - CUT_OFF);

export function useChartData(chart: PriceChartProps['chart'], livePrice: number) {
  const { line, zoomLine, period, labelPeriod, isZooming } = chart;
  const [zoom, setZoom] = useState({ period, isZooming, startPrice: livePrice, progress: 0 });
  if (zoom.period !== period || zoom.isZooming !== isZooming) {
    setZoom({ period, isZooming, startPrice: livePrice, progress: 0 });
  }
  const { startPrice, progress } = zoom;

  useEffect(() => {
    if (!isZooming) return;
    let first: number | undefined;
    let last: number | undefined;
    let frame = requestAnimationFrame(function step(now) {
      first ??= now;
      // Liveline draws these prices in the next frame.
      const passed = now - first + (last ? now - last : 1000 / 60);
      last = now;
      const share = isMotionReduced() ? 1 : Math.min(passed / ZOOM_TIME, 1);
      setZoom((zoom) => ({ ...zoom, progress: (1 - Math.cos(share * Math.PI)) / 2 }));
      if (share < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [period, isZooming]);

  const ranges = useMemo(
    () =>
      zoomLine && zoomRanges(zoomLine, startPrice, shownSeconds(labelPeriod), shownSeconds(period)),
    [zoomLine, startPrice, labelPeriod, period],
  );

  return useMemo(() => {
    // Liveline counts time in seconds.
    if (!zoomLine || !ranges) {
      return {
        data: line.map(({ time, price }) => ({ time: time / 1000, value: price })),
        value: livePrice,
      };
    }
    const stretch = stretchToFit(ranges, progress);
    const [low, high] = progress === 0 ? findEnds(zoomLine, shownSeconds(period)) : [];
    return {
      data: zoomLine.map((point) => ({
        time: point.time / 1000,
        // Shows Liveline how high the new period is, in the one frame where it looks.
        value: point === low || point === high ? point.to : stretch(mixPrice(point, progress)),
      })),
      value: stretch(livePrice),
    };
  }, [line, zoomLine, ranges, livePrice, progress, period]);
}

// Liveline changes its height in a straight line, which squashes the prices in the middle of a zoom.
function stretchToFit(ranges: PriceRange[], progress: number) {
  const liveline = mixRanges(ranges[0]!, ranges.at(-1)!, progress);
  const wanted = rangeAt(ranges, progress);
  const scale = (liveline.max - liveline.min) / (wanted.max - wanted.min);
  return (price: number) => liveline.min + (price - wanted.min) * scale;
}

function findEnds(line: ZoomPoint[], seconds: number) {
  const start = line.at(-1)!.time - seconds * 1000;
  const shown = line.filter(({ time }) => time >= start).sort((a, b) => a.to - b.to);
  return [shown[0], shown.at(-1)];
}
