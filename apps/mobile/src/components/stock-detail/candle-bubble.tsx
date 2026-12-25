import type { Period } from '@mini-trading/shared';
import {
  boxSide,
  candleLevel,
  candleText,
  COLORS,
  formatTime,
  PERIOD_INFO,
  type CandleSet,
} from '@mini-trading/shared/client';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import type { ChartOverlayContext } from 'react-native-livechart';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { Text } from '@/components/shared/text';
import { CARD_SHADOW, RADII, space } from '@/theme';

interface CandleBubbleProps {
  set: CandleSet;
  index: number;
  period: Period;
  scale: ChartOverlayContext['scale'];
  // The empty part of the chart after the live price, from 0 to 1.
  endSpace: number;
}

const GAP = space(2);

export function CandleBubble({ set, index, period, scale, endSpace }: CandleBubbleProps) {
  const candle = set.candles[index]!;
  const level = candleLevel(set, candle);
  const { isOnRight, reach } = boxSide(set, index);
  const { width } = useWindowDimensions();
  const place = useAnimatedStyle(() => {
    const { top, bottom } = scale.get().plot;
    return { top, height: bottom - top };
  });
  const spaceBeside = useAnimatedStyle(() => {
    const { left, right } = scale.get().plot;
    const shown = (right - left) * (1 - endSpace);
    return { flexBasis: (isOnRight ? left : width - left - shown) + shown * reach + GAP };
  });
  return (
    <Animated.View
      style={[styles.place, { flexDirection: isOnRight ? 'row' : 'row-reverse' }, place]}
    >
      {/* It shrinks when the box needs its room, so a wide box stays on the screen. */}
      <Animated.View style={[styles.beside, spaceBeside]} />
      <View>
        {/* The space above and below keeps the box beside its candle and inside the chart. */}
        <View style={{ flexGrow: level }} />
        <View style={styles.bubble}>
          <Text size="small" color={COLORS.muted}>
            {formatTime(candle.realTime, PERIOD_INFO[period].pointTime)}
          </Text>
          {candleText(candle).map(({ label, price }) => (
            <View key={label} style={styles.price}>
              <Text size="small" color={COLORS.muted}>
                {label}
              </Text>
              <Text size="small" font="semibold">
                {price}
              </Text>
            </View>
          ))}
        </View>
        <View style={{ flexGrow: 1 - level }} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  place: { position: 'absolute', left: 0, right: 0, pointerEvents: 'none' },
  beside: { flexShrink: 1 },
  bubble: {
    minWidth: space(37),
    paddingHorizontal: space(3.5),
    paddingVertical: space(2),
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: RADII.card,
    backgroundColor: COLORS.card,
    boxShadow: CARD_SHADOW,
  },
  price: { flexDirection: 'row', justifyContent: 'space-between', gap: space(2) },
});
