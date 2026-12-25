import { COLORS } from '@mini-trading/shared/client';
import { StyleSheet } from 'react-native';
import type { ChartOverlayContext } from 'react-native-livechart';
import Animated, {
  Easing,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { space } from '@/theme';

// Starting earlier hides most of the drawing, because the phone is still busy opening the page.
const DELAY = 300;
const DRAW = { duration: 1000, easing: Easing.inOut(Easing.quad) };
const SOFT_EDGE = space(8);

// Covers the line, then moves away to the right, so the line looks drawn from left to right.
export function ChartReveal({ scale }: Pick<ChartOverlayContext, 'scale'>) {
  const drawn = useSharedValue(0);
  useAnimatedReaction(
    () => scale.get().plot.bottom > 0,
    (isReady, wasReady) => {
      if (isReady && !wasReady) drawn.set(withDelay(DELAY, withTiming(1, DRAW)));
    },
  );
  const place = useAnimatedStyle(() => {
    const { left, right, bottom } = scale.get().plot;
    const start = left - SOFT_EDGE + (right - left + SOFT_EDGE) * drawn.get();
    return { left: start, width: right - start, height: bottom };
  });
  return <Animated.View style={[styles.cover, place]} />;
}

const styles = StyleSheet.create({
  cover: {
    position: 'absolute',
    top: 0,
    backgroundImage: `linear-gradient(to right, ${COLORS.card}00, ${COLORS.card} ${SOFT_EDGE}px)`,
    pointerEvents: 'none',
  },
});
