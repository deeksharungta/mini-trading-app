import type { Period } from '@mini-trading/shared';
import { ZOOM } from '@mini-trading/shared/client';
import { useEffect, useState } from 'react';
import { runFrames } from '@/lib/run-frames';

// Goes from 0 to 1 during each zoom, slowly at the start and the end.
export function useZoomProgress(period: Period, isZooming: boolean) {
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
