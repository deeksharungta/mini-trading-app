import type { Period } from '@mini-trading/shared';
import {
  bubbleLeft,
  CANDLE_BUBBLE_WIDTH,
  candleLevel,
  candleText,
  COLORS,
  formatTime,
  PERIOD_INFO,
  type CandleSet,
} from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import type { ChartOverlayContext } from 'react-native-livechart';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { Text } from '@/components/shared/text';
import { CARD_SHADOW, RADII, space } from '@/theme';

interface CandleBubbleProps {
  x: number;
  set: CandleSet;
  index: number;
  period: Period;
  scale: ChartOverlayContext['scale'];
}

export function CandleBubble({ x, set, index, period, scale }: CandleBubbleProps) {
  const candle = set.candles[index]!;
  const level = candleLevel(set, candle);
  const place = useAnimatedStyle(() => {
    const { top, bottom } = scale.get().plot;
    return { top, height: bottom - top };
  });
  return (
    <Animated.View style={[styles.place, { left: bubbleLeft(x) }, place]}>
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
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  place: { position: 'absolute', width: CANDLE_BUBBLE_WIDTH, pointerEvents: 'none' },
  bubble: {
    paddingHorizontal: space(3.5),
    paddingVertical: space(2),
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: RADII.card,
    backgroundColor: COLORS.card,
    boxShadow: CARD_SHADOW,
  },
  price: { flexDirection: 'row', justifyContent: 'space-between' },
});
