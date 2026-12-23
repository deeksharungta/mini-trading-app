import { COLORS } from '@mini-trading/shared/client';
import { useEffect } from 'react';
import Animated, { useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { RADII } from '@/theme';

interface SkeletonProps {
  width: number;
  height: number;
  radius?: number;
}

export function Skeleton({ width, height, radius = RADII.skeleton }: SkeletonProps) {
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.set(withRepeat(withTiming(0.5, { duration: 1000 }), -1, true));
  }, [opacity]);

  return (
    <Animated.View
      style={{ width, height, borderRadius: radius, backgroundColor: COLORS.line, opacity }}
    />
  );
}
