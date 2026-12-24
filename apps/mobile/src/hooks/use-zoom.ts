import { ZOOM_TIME, type PriceRange } from '@mini-trading/shared/client';
import { useEffect } from 'react';
import {
  Easing,
  useAnimatedReaction,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

const ZOOM = { duration: ZOOM_TIME, easing: Easing.inOut(Easing.sin) };

interface Zoom {
  window: number;
  oldWindow: number;
  range: PriceRange;
  endSpace: number;
  isZooming: boolean;
}

// On its own, the chart's height jumps each time a higher or lower price comes into view.
export function useZoom({ oldWindow, range: { min, max }, endSpace, isZooming, ...zoom }: Zoom) {
  const seconds = zoom.window;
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

  useAnimatedReaction(
    () => ({ ...height.get(), shown: Math.exp(logarithm.get()) }),
    ({ shown, ...heights }) => {
      window.set(shown);
      range.set(heights);
      // The chart ignores the range unless it also has an end.
      end.set(isZooming ? Date.now() / 1000 + shown * endSpace : null);
    },
  );

  // From 0 to 1 during a zoom.
  const progress = useDerivedValue(() => {
    const from = Math.log(oldWindow);
    const distance = Math.log(seconds) - from;
    return distance === 0 ? 1 : Math.min((logarithm.get() - from) / distance, 1);
  });

  return { viewport: { end, window, range, windowSmoothing: false }, progress };
}
