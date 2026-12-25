import {
  priceRange,
  rangeAt,
  useZoomRanges,
  ZOOM_TIME,
  type PriceChartProps,
  type PriceRange,
} from '@mini-trading/shared/client';
import { useEffect, useState } from 'react';
import {
  Easing,
  useAnimatedReaction,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

const ZOOM = { duration: ZOOM_TIME, easing: Easing.inOut(Easing.sin) };

export function useZoom(chart: PriceChartProps['chart'], livePrice: number, endSpace: number) {
  const { line, isZooming } = chart;
  const seconds = chart.seconds / (1 - endSpace);
  const oldSeconds = chart.labelSeconds / (1 - endSpace);
  const ranges = useZoomRanges(chart, livePrice);
  const { min, max } = priceRange(line, livePrice, chart.seconds);
  // The chart's own height starts flat and grows, so it gets the right one until its first frame.
  const [isOpening, setIsOpening] = useState(true);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setIsOpening(false));
    return () => cancelAnimationFrame(frame);
  }, []);

  const end = useSharedValue<number | null>(null);
  const window = useSharedValue<number | null>(seconds);
  const range = useSharedValue<PriceRange | null>(null);
  // Animating the logarithm keeps the zoom even, because 5Y is over a thousand times longer than 1D.
  const logarithm = useSharedValue(Math.log(seconds));
  const height = useSharedValue({ min, max });

  useEffect(() => {
    logarithm.set(withTiming(Math.log(seconds), ZOOM));
  }, [logarithm, seconds]);

  // On its own, so prices that arrive during a zoom don't slow it down.
  useEffect(() => {
    height.set(withTiming({ min, max }, ZOOM));
  }, [height, min, max]);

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
      prices: ranges ? rangeAt(ranges, progress.get()) : height.get(),
    }),
    ({ shown, prices }) => {
      window.set(shown);
      range.set(prices);
      // The chart ignores the range unless it also has an end.
      end.set(isOpening || isZooming ? Date.now() / 1000 + shown * endSpace : null);
    },
  );

  return {
    viewport: { end, window, range, windowSmoothing: false },
    // The chart jumps to its own height, without easing, when this changes.
    snapKey: isOpening ? 'opening' : 'open',
    progress,
  };
}
