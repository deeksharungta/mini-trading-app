import type { PriceRange } from '@mini-trading/shared/client';
import { useEffect } from 'react';
import {
  Easing,
  useAnimatedReaction,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

// The same as the website's chart.
const ZOOM = { duration: 750, easing: Easing.inOut(Easing.sin) };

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
  // Animating the logarithm keeps the zoom even, because 5Y is 1,825 times longer than 1D.
  const view = useSharedValue({ logarithm: Math.log(seconds), min, max });

  useEffect(() => {
    view.set(withTiming({ logarithm: Math.log(seconds), min, max }, ZOOM));
  }, [view, seconds, min, max]);

  useAnimatedReaction(
    () => view.get(),
    (next) => {
      const shown = Math.exp(next.logarithm);
      window.set(shown);
      range.set({ min: next.min, max: next.max });
      // The chart ignores the range unless it also has an end.
      end.set(isZooming ? Date.now() / 1000 + shown * endSpace : null);
    },
  );

  // From 0 to 1 during a zoom.
  const progress = useDerivedValue(() => {
    const from = Math.log(oldWindow);
    const distance = Math.log(seconds) - from;
    return distance === 0 ? 1 : (view.get().logarithm - from) / distance;
  });

  return { viewport: { end, window, range, windowSmoothing: false }, progress };
}
