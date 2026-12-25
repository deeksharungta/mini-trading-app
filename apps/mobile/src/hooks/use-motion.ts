import {
  MORPH,
  ZOOM,
  candleRoom,
  priceRange,
  rangeAt,
  useZoomRanges,
  withRoom,
  type PriceChartProps,
  type PriceRange,
} from '@mini-trading/shared/client';
import { useEffect } from 'react';
import {
  Easing,
  useAnimatedReaction,
  useDerivedValue,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

export function useZoom(chart: PriceChartProps['chart'], livePrice: number, endSpace: number) {
  const { line } = chart;
  const seconds = chart.seconds / (1 - endSpace);
  const oldSeconds = chart.labelSeconds / (1 - endSpace);
  const ranges = useZoomRanges(chart, livePrice);
  const { min, max } = priceRange(line, livePrice, chart.seconds);
  const { above, below } = candleRoom(chart.candles, line, chart.seconds, livePrice);

  const now = useSharedValue<number | null>(null);
  const end = useSharedValue<number | null>(null);
  const window = useSharedValue<number | null>(seconds);
  const range = useSharedValue<PriceRange | null>(null);
  // Animating the logarithm keeps the zoom even, because 5Y is over a thousand times longer than 1D.
  const logarithm = useSharedValue(Math.log(seconds));
  const height = useSharedValue({ min, max });
  const room = useSharedValue({ above, below });

  useEffect(() => {
    now.set(Date.now() / 1000);
  }, [now, livePrice]);

  useEffect(() => {
    logarithm.set(withTiming(Math.log(seconds), ZOOM));
  }, [logarithm, seconds]);

  // On its own, so prices that arrive during a zoom don't slow it down.
  useEffect(() => {
    height.set(withTiming({ min, max }, ZOOM));
  }, [height, min, max]);

  useEffect(() => {
    room.set(withTiming({ above, below }, ZOOM));
  }, [room, above, below]);

  // From 0 to 1 during a zoom.
  const progress = useDerivedValue(() => {
    const from = Math.log(oldSeconds);
    const distance = Math.log(seconds) - from;
    if (distance === 0) return 1;
    return Math.min(Math.max((logarithm.get() - from) / distance, 0), 1);
  });

  useAnimatedReaction(
    () => ({
      shown: Math.exp(logarithm.get()),
      prices: withRoom(ranges ? rangeAt(ranges, progress.get()) : height.get(), room.get()),
      time: now.get(),
    }),
    ({ shown, prices, time }) => {
      window.set(shown);
      range.set(prices);
      // The chart ignores the range unless it also has an end, and its own has no room for candles.
      end.set((time ?? Date.now() / 1000) + shown * endSpace);
    },
  );

  return {
    viewport: { end, window, range, windowSmoothing: false },
    progress,
  };
}

// 0 is the line and 1 is candles.
export function useMorph(isCandles: boolean) {
  const target = isCandles ? 1 : 0;
  const morph = useSharedValue(target);
  useEffect(() => {
    morph.set(withTiming(target, MORPH));
  }, [morph, target]);
  return morph;
}

// Goes from 0 to 1 again and again. It stays at 1 when the phone has motion turned off.
export function useLoop(duration: number) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.set(withRepeat(withTiming(1, { duration, easing: Easing.linear }), -1));
  }, [duration, progress]);

  return progress;
}
