import { COLORS } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { useLoop } from '@/hooks/use-motion';
import { RADII, SHIMMER_TIME } from '@/theme';

interface SkeletonProps {
  width: number;
  height: number;
  radius?: number;
}

export function Skeleton({ width, height, radius = RADII.skeleton }: SkeletonProps) {
  return (
    <View style={[styles.block, { width, height, borderRadius: radius }]}>
      <Shimmer />
    </View>
  );
}

// A band of light that crosses the grey shapes it is placed over.
export function Shimmer() {
  const progress = useLoop(SHIMMER_TIME);
  const moving = useAnimatedStyle(() => ({
    transform: [{ translateX: `${progress.get() * 200 - 100}%` }],
  }));
  return <Animated.View style={[styles.light, moving]} />;
}

const CLEAR = `${COLORS.card}00`;

const styles = StyleSheet.create({
  block: { overflow: 'hidden', backgroundColor: COLORS.line },
  light: {
    ...StyleSheet.absoluteFill,
    backgroundImage: `linear-gradient(to right, ${CLEAR}, ${COLORS.card}b3, ${CLEAR})`,
  },
});
