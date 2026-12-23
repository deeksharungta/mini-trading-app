import { COLORS, DRAWINGS } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import Animated, { Keyframe } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { Icon } from '@/components/shared/icon';
import { Message } from '@/components/shared/message';
import { CARD_SHADOW, EASE_OUT, RADII, space } from '@/theme';

const STAR_LANDS = new Keyframe({
  0: { transform: [{ scale: 0.3 }, { rotate: '-70deg' }] },
  50: { transform: [{ scale: 1.35 }, { rotate: '10deg' }], easing: EASE_OUT },
  100: { transform: [{ scale: 1 }, { rotate: '0deg' }], easing: EASE_OUT },
})
  .duration(500)
  .delay(250);

export function EmptyWatchlist({ onBrowse }: { onBrowse: () => void }) {
  return (
    <Message
      title="Your watchlist is empty"
      text="Star the stocks you follow, and their live prices will show up here."
      buttonLabel="Browse all stocks"
      onPress={onBrowse}
      picture={<StarredRow />}
    />
  );
}

function StarredRow() {
  return (
    <View style={styles.picture}>
      <View style={[styles.card, styles.back]} />
      <View style={[styles.card, styles.middle]} />
      <View style={[styles.card, styles.front]}>
        <View style={styles.logo} />
        <View style={styles.name}>
          <View style={styles.longLine} />
          <View style={styles.shortLine} />
        </View>
        <Svg width={space(14)} height={space(6)} viewBox="0 0 56 24">
          <Path
            d={DRAWINGS.chartLine}
            fill="none"
            stroke={COLORS.gain}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
        <Animated.View entering={STAR_LANDS}>
          <Icon name="star" color={COLORS.starEdge} fill={COLORS.star} />
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  picture: { width: space(60), height: space(24), marginBottom: space(7) },
  card: {
    position: 'absolute',
    height: space(14),
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: RADII.card,
    backgroundColor: COLORS.card,
  },
  back: { left: space(8), right: space(8), opacity: 0.5 },
  middle: { top: space(3), left: space(4), right: space(4), opacity: 0.8 },
  front: {
    top: space(7),
    left: 0,
    right: 0,
    height: space(16),
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(3),
    paddingHorizontal: space(3.5),
    boxShadow: CARD_SHADOW,
  },
  logo: {
    width: space(9),
    height: space(9),
    borderRadius: RADII.round,
    backgroundColor: COLORS.tint,
  },
  name: { flex: 1, gap: space(2) },
  longLine: {
    width: space(14),
    height: space(2.5),
    borderRadius: RADII.round,
    backgroundColor: COLORS.line,
  },
  shortLine: {
    width: space(8),
    height: space(2),
    borderRadius: RADII.round,
    backgroundColor: COLORS.tint,
  },
});
