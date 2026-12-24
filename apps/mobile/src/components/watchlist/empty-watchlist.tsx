import { COLORS, DRAWINGS } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, Keyframe } from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';
import { Icon } from '@/components/shared/icon';
import { Message } from '@/components/shared/message';
import { CARD, EASE_OUT, ICON_SIZE, RADII, space } from '@/theme';

const PICTURE = { width: space(60), height: space(24), viewBox: '0 0 240 96' };
const RIPPLE_SIZE = space(11);

const easing = Easing.inOut(Easing.quad);
// The pointer arrives after 650ms. The star and the ring start then.
const POINTER = new Keyframe({
  0: { opacity: 0, transform: [{ translateX: 34 }, { translateY: 40 }] },
  45: { opacity: 1, transform: [{ translateX: 6 }, { translateY: 6 }], easing },
  58: { opacity: 1, transform: [{ translateX: -2 }, { translateY: -2 }], easing },
  100: { opacity: 1, transform: [{ translateX: 0 }, { translateY: 0 }], easing },
}).duration(1100);
const STAR = new Keyframe({
  0: { transform: [{ scale: 0 }] },
  59: { transform: [{ scale: 0 }] },
  80: { transform: [{ scale: 1.15 }], easing: EASE_OUT },
  100: { transform: [{ scale: 1 }], easing },
}).duration(1100);
const RIPPLE = new Keyframe({
  0: { opacity: 0, transform: [{ scale: 0.4 }] },
  58: { opacity: 0, transform: [{ scale: 0.4 }] },
  59: { opacity: 1, transform: [{ scale: 0.4 }] },
  100: { opacity: 0, transform: [{ scale: 1 }], easing: EASE_OUT },
}).duration(1100);

export function EmptyWatchlist({ onBrowse }: { onBrowse: () => void }) {
  return (
    <Message
      title="Your watchlist is empty"
      text="Star the stocks you follow, and their live prices will show up here."
      button={{ label: 'Browse all stocks', onPress: onBrowse }}
      picture={<TapTheStar />}
    />
  );
}

// A pointer shows what to press.
function TapTheStar() {
  return (
    <View style={styles.picture}>
      <View style={styles.card} />
      <Svg {...PICTURE} strokeWidth={7} strokeLinecap="round">
        <Circle cx={48} cy={48} r={15} fill={COLORS.tint} />
        <Path d="M76 42h42M76 55h22" stroke={COLORS.line} />
      </Svg>
      <View style={styles.star}>
        <Icon name="star" color={COLORS.muted} />
      </View>
      <Animated.View entering={STAR} style={styles.star}>
        <Icon name="star" color={COLORS.starEdge} fill={COLORS.star} />
      </Animated.View>
      <Animated.View entering={RIPPLE} style={styles.ripple} />
      <Animated.View entering={POINTER} style={StyleSheet.absoluteFill}>
        <Svg {...PICTURE}>
          <Path d={DRAWINGS.pointer} fill={COLORS.brand} stroke={COLORS.card} strokeWidth={2} />
        </Svg>
      </Animated.View>
    </View>
  );
}

const around = (size: number) => ({
  position: 'absolute' as const,
  left: 190 - size / 2,
  top: 48 - size / 2,
  width: size,
  height: size,
});

const styles = StyleSheet.create({
  picture: { width: PICTURE.width, height: PICTURE.height, marginBottom: space(6) },
  card: {
    ...CARD,
    position: 'absolute',
    top: space(5),
    left: space(5),
    right: space(5),
    height: space(14),
  },
  star: around(ICON_SIZE),
  ripple: {
    ...around(RIPPLE_SIZE),
    borderRadius: RADII.round,
    borderWidth: 2,
    borderColor: COLORS.star,
    opacity: 0,
  },
});
