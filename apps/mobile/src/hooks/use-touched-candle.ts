import { candleIndexAt, withLivePrice, type PriceChartProps } from '@mini-trading/shared/client';
import { useState } from 'react';
import type { ScrubPoint } from 'react-native-livechart';
import { tapLightly } from '@/lib/haptics';

export function useTouchedCandle(chart: PriceChartProps['chart'], livePrice: number) {
  const { line, seconds, candles, isCandles, isZooming, isMorphing } = chart;
  const [touch, setTouch] = useState<{ index: number; x: number }>();
  const isStill = isCandles && !isZooming && !isMorphing;

  function onScrub(point: ScrubPoint | null) {
    if (!isStill || !point) return setTouch(undefined);
    const share = 1 - (line.at(-1)!.time / 1000 - point.time) / seconds;
    const index = candleIndexAt(candles, share);
    if (index === touch?.index) return;
    // The chart already gives a tap when it is first held.
    if (touch) tapLightly();
    setTouch({ index, x: point.x });
  }

  const set = withLivePrice(candles, livePrice);
  const isShown = touch && isStill && touch.index < set.candles.length;
  return { touched: isShown ? { ...touch, set } : undefined, onScrub };
}
