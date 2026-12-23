import { useEffect } from 'react';
import { Easing, useAnimatedReaction, useSharedValue, withTiming } from 'react-native-reanimated';

const ZOOM = { duration: 750, easing: Easing.inOut(Easing.cubic) };

// Animating the logarithm keeps the zoom even, because 5Y is 1,825 times longer than 1D.
export function useZoom(seconds: number) {
  const end = useSharedValue<number | null>(null);
  const window = useSharedValue<number | null>(seconds);
  const logarithm = useSharedValue(Math.log(seconds));

  useEffect(() => {
    logarithm.set(withTiming(Math.log(seconds), ZOOM));
  }, [logarithm, seconds]);

  useAnimatedReaction(
    () => Math.exp(logarithm.get()),
    (next) => window.set(next),
  );

  return { end, window, windowSmoothing: false };
}
