import { COLORS } from '@mini-trading/shared/client';
import { StyleSheet } from 'react-native';
import Animated, { Keyframe } from 'react-native-reanimated';
import { Icon } from '@/components/shared/icon';
import { EASE_OUT } from '@/theme';

const GAP = 40;

const COPIES = [
  { x: -18, y: -30, rotate: '-36deg' },
  { x: -9, y: -39, rotate: '-18deg' },
  { x: 0, y: -30, rotate: '0deg' },
  { x: 9, y: -39, rotate: '18deg' },
  { x: 18, y: -30, rotate: '36deg' },
].map(({ x, y, rotate }, index) => ({
  x,
  float: new Keyframe({
    0: {
      opacity: 1,
      transform: [{ translateX: 0 }, { translateY: 0 }, { scale: 0.2 }, { rotate: '0deg' }],
    },
    60: {
      opacity: 1,
      transform: [
        { translateX: x * 0.84 },
        { translateY: y * 0.84 },
        { scale: 0.41 },
        { rotate: '0deg' },
      ],
      easing: EASE_OUT,
    },
    100: {
      opacity: 0,
      transform: [{ translateX: x }, { translateY: y }, { scale: 0.45 }, { rotate }],
      easing: EASE_OUT,
    },
  })
    .duration(800)
    .delay(index * GAP),
}));

// Small stars rise out of the button and fade.
export function FloatingStars() {
  return COPIES.map(({ x, float }) => (
    <Animated.View key={x} entering={float} pointerEvents="none" style={styles.copy}>
      <Icon name="star" color={COLORS.starEdge} fill={COLORS.star} />
    </Animated.View>
  ));
}

const styles = StyleSheet.create({ copy: { position: 'absolute', opacity: 0 } });
