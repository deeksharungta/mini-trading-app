import type { Period } from '@mini-trading/shared';
import { ZOOM_TIME } from '@mini-trading/shared/client';
import { useEffect, useState } from 'react';
import { isMotionReduced } from '@/lib/is-motion-reduced';

// Goes from 0 to 1 during each zoom, slowly at the start and the end.
export function useZoomProgress(period: Period, isZooming: boolean) {
  const [zoom, setZoom] = useState({ period, isZooming, progress: 0 });
  if (zoom.period !== period || zoom.isZooming !== isZooming) {
    setZoom({ period, isZooming, progress: 0 });
  }

  useEffect(() => {
    if (!isZooming) return;
    let start: number | undefined;
    let frame = requestAnimationFrame(function step(now) {
      start ??= now;
      const share = isMotionReduced() ? 1 : Math.min((now - start) / ZOOM_TIME, 1);
      setZoom({ period, isZooming, progress: (1 - Math.cos(share * Math.PI)) / 2 });
      if (share < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [period, isZooming]);

  return zoom.progress;
}
