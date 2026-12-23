import { COLORS } from '@mini-trading/shared/client';
import { StyleSheet } from 'react-native';
import Animated, { css, Keyframe } from 'react-native-reanimated';
import { EASE_OUT, space } from '@/theme';
import { Text, type TextSize } from './text';

// It doesn't fade in, because a price with a missing digit looks like a different price.
const rollFrom = (translateY: number) =>
  new Keyframe({
    0: { transform: [{ translateY }] },
    100: { transform: [{ translateY: 0 }], easing: EASE_OUT },
  }).duration(200);
const ROLLS = { gain: rollFrom(space(1)), loss: rollFrom(-space(1)) };

interface ChangedDigitProps {
  digit: string;
  flash: 'gain' | 'loss';
  size: TextSize;
}

export function ChangedDigit({ digit, flash, size }: ChangedDigitProps) {
  return (
    <Animated.View entering={ROLLS[flash]}>
      <Text size={size} font="semibold">
        {digit}
      </Text>
      <Animated.View style={[StyleSheet.absoluteFill, styles.fading]}>
        <Text size={size} font="semibold" color={COLORS[flash]}>
          {digit}
        </Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = css.create({
  fading: {
    opacity: 0,
    animationName: { from: { opacity: 1 }, '30%': { opacity: 1 }, to: { opacity: 0 } },
    animationDuration: 700,
  },
});
