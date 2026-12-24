import { ZOOM_TIME, type PriceChartProps } from '@mini-trading/shared/client';
import { useEffect, useMemo, useState } from 'react';
import { isMotionReduced } from '@/lib/is-motion-reduced';

// Liveline counts time in seconds.
export function useChartData({ line, zoomLine, period, isZooming }: PriceChartProps['chart']) {
  const [zoom, setZoom] = useState({ period, isZooming, start: 0, progress: 0 });
  if (zoom.period !== period || zoom.isZooming !== isZooming) {
    // A zoom that interrupts another one carries on from where the line is.
    const start = zoom.isZooming ? zoom.progress : 0;
    setZoom({ period, isZooming, start, progress: start });
  }
  const { start, progress } = zoom;

  useEffect(() => {
    if (!isZooming) return;
    const startTime = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const passed = isMotionReduced() ? 1 : Math.min(Math.max(now - startTime, 0) / ZOOM_TIME, 1);
      const eased = (1 - Math.cos(passed * Math.PI)) / 2;
      setZoom({ period, isZooming, start, progress: start + (1 - start) * eased });
      if (passed < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [period, isZooming, start]);

  return useMemo(() => {
    if (!zoomLine) return line.map(({ time, price }) => ({ time: time / 1000, value: price }));
    return zoomLine.map(({ time, from, to }) => ({
      time: time / 1000,
      value: from + (to - from) * progress,
    }));
  }, [line, zoomLine, progress]);
}
