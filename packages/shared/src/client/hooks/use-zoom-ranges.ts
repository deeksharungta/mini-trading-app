'use client';

import { useMemo, useState } from 'react';
import { zoomRanges } from '../lib/zoom-ranges';
import type { PriceChartProps } from './use-chart';

export function useZoomRanges(
  { zoomLine, period, seconds, labelSeconds }: PriceChartProps['chart'],
  livePrice: number,
) {
  // Set when a period is chosen, so new prices don't restart a zoom.
  const [start, setStart] = useState({ period, livePrice });
  if (start.period !== period) setStart({ period, livePrice });

  return useMemo(
    () => zoomLine && zoomRanges(zoomLine, start.livePrice, labelSeconds, seconds),
    [zoomLine, start.livePrice, labelSeconds, seconds],
  );
}
