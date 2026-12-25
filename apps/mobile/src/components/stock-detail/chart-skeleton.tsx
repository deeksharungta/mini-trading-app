import { COLORS, DRAWINGS } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { useLoop } from '@/hooks/use-motion';
import { SHIMMER_TIME } from '@/theme';

export function ChartSkeleton() {
  const progress = useLoop(SHIMMER_TIME);
  const moving = useAnimatedStyle(() => ({
    transform: [{ translateX: `${(progress.get() * 2 - 1) * 33}%` }],
  }));

  return (
    <View accessible accessibilityLabel="Loading chart" style={styles.chart}>
      <Svg width="100%" height="100%" viewBox="0 -4 100 48" preserveAspectRatio="none">
        <Path
          d={DRAWINGS.chartSkeleton}
          fill="none"
          stroke={COLORS.muted}
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
      </Svg>
      <Animated.View style={[styles.cover, moving]} />
    </View>
  );
}

const PALE = `${COLORS.card}bf`;

const styles = StyleSheet.create({
  chart: { flex: 1, overflow: 'hidden' },
  // Pales the line, except in the clear band that moves across.
  cover: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '-100%',
    width: '300%',
    backgroundImage: `linear-gradient(to right, ${PALE} 40%, ${COLORS.card}00, ${PALE} 60%)`,
  },
});
