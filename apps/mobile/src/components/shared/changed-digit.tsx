import { COLORS } from '@mini-trading/shared/client';
import { StyleSheet } from 'react-native';
import Animated, { Keyframe } from 'react-native-reanimated';
import { EASE_OUT, space } from '@/theme';
import { Text } from './text';

// It doesn't fade in, because a price with a missing digit looks like a different price.
const rollFrom = (translateY: number) =>
  new Keyframe({
    0: { transform: [{ translateY }] },
    100: { transform: [{ translateY: 0 }], easing: EASE_OUT },
  }).duration(200);
const ROLLS = { gain: rollFrom(space(1)), loss: rollFrom(-space(1)) };

const FADE = new Keyframe({
  0: { opacity: 1 },
  30: { opacity: 1 },
  100: { opacity: 0 },
}).duration(700);

export function ChangedDigit({ digit, flash }: { digit: string; flash: 'gain' | 'loss' }) {
  return (
    <Animated.View entering={ROLLS[flash]}>
      <Text size="row" font="semibold">
        {digit}
      </Text>
      <Animated.View entering={FADE} style={[StyleSheet.absoluteFill, styles.faded]}>
        <Text size="row" font="semibold" color={COLORS[flash]}>
          {digit}
        </Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({ faded: { opacity: 0 } });
