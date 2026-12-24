import { useEffect } from 'react';
import { Easing, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

// Goes from 0 to 1 again and again. It stays at 1 when the phone has motion turned off.
export function useLoop(duration: number) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.set(withRepeat(withTiming(1, { duration, easing: Easing.linear }), -1));
  }, [duration, progress]);

  return progress;
}
