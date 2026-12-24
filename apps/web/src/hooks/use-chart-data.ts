import type { PriceChartProps } from '@mini-trading/shared/client';
import { useEffect, useMemo, useState } from 'react';
import { isMotionReduced } from '@/lib/is-motion-reduced';

// The same as Liveline's own zoom.
const ZOOM_TIME = 750;

// Liveline counts time in seconds.
export function useChartData({ line, zoomLine }: PriceChartProps['chart']) {
  const [zoom, setZoom] = useState({ zoomLine, progress: 0 });
  const progress = zoom.zoomLine === zoomLine ? zoom.progress : 0;

  useEffect(() => {
    if (!zoomLine) return;
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const passed = isMotionReduced() ? 1 : Math.min(Math.max(now - start, 0) / ZOOM_TIME, 1);
      setZoom({ zoomLine, progress: (1 - Math.cos(passed * Math.PI)) / 2 });
      if (passed < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [zoomLine]);

  return useMemo(() => {
    if (!zoomLine) return line.map(({ time, price }) => ({ time: time / 1000, value: price }));
    return zoomLine.map(({ time, from, to }) => ({
      time: time / 1000,
      value: from + (to - from) * progress,
    }));
  }, [line, zoomLine, progress]);
}
