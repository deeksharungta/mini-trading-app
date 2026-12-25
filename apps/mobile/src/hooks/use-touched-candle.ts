import { candleIndexAt, withLivePrice, type PriceChartProps } from '@mini-trading/shared/client';
import { useState } from 'react';
import type { ScrubPoint } from 'react-native-livechart';
import { tapLightly } from '@/lib/haptics';

export function useTouchedCandle(chart: PriceChartProps['chart'], livePrice: number) {
  const { line, seconds, candles, isCandles, isZooming, isMorphing } = chart;
  const [touch, setTouch] = useState<number>();
  const isStill = isCandles && !isZooming && !isMorphing;

  function onScrub(point: ScrubPoint | null) {
    if (!isStill || !point) return setTouch(undefined);
    const share = 1 - (line.at(-1)!.time / 1000 - point.time) / seconds;
    const index = candleIndexAt(candles, share);
    if (index === touch) return;
    // The chart already gives a tap when it is first held.
    if (touch !== undefined) tapLightly();
    setTouch(index);
  }

  const set = withLivePrice(candles, livePrice);
  const isShown = touch !== undefined && isStill && touch < set.candles.length;
  return { touched: isShown ? { index: touch, set } : undefined, onScrub };
}
