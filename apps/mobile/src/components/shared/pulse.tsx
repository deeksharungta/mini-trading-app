import { useEffect, type ReactNode } from 'react';
import Animated, { useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

export function Pulse({ children }: { children: ReactNode }) {
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.set(withRepeat(withTiming(0.5, { duration: 1000 }), -1, true));
  }, [opacity]);

  return <Animated.View style={{ opacity }}>{children}</Animated.View>;
}
