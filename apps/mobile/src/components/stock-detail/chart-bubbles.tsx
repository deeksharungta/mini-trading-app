import type { Period } from '@mini-trading/shared';
import {
  boxSide,
  candleLevel,
  candleText,
  COLORS,
  formatPrice,
  formatTime,
  PERIOD_INFO,
  realTimeAt,
  type CandleSet,
  type ChartPoint,
} from '@mini-trading/shared/client';
import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import type { ChartOverlayContext, TooltipRenderProps } from 'react-native-livechart';
import Animated, { useAnimatedReaction, useAnimatedStyle } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { Text } from '@/components/ui/text';
import { CARD_SHADOW, RADII, space } from '@/theme';

const GAP = space(2);

interface ChartBubbleProps extends Pick<TooltipRenderProps, 'time' | 'value'> {
  line: ChartPoint[];
  period: Period;
}

// The price on the line, where the finger is.
export function ChartBubble({ time, value, line, period }: ChartBubbleProps) {
  const [point, setPoint] = useState({ time: 0, price: 0 });
  useAnimatedReaction(
    () => ({ time: time.get(), price: value.get() ?? 0 }),
    (next) => scheduleOnRN(setPoint, next),
  );
  return (
    // It stays invisible until it has a price. It can't be empty, because the chart measures it.
    <View style={[styles.bubble, styles.linePrice, { opacity: point.price ? 1 : 0 }]}>
      <Text font="semibold">{formatPrice(point.price)}</Text>
      <Text size="small" color={COLORS.muted}>
        {formatTime(realTimeAt(line, point.time * 1000), PERIOD_INFO[period].pointTime)}
      </Text>
    </View>
  );
}

interface CandleBubbleProps {
  set: CandleSet;
  index: number;
  period: Period;
  scale: ChartOverlayContext['scale'];
  // The empty part of the chart after the live price, from 0 to 1.
  endSpace: number;
}

// The four prices of the candle the finger is on.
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
        <View style={[styles.bubble, styles.candlePrices]}>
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
  bubble: {
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.card,
    boxShadow: CARD_SHADOW,
  },
  linePrice: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: space(2),
    paddingHorizontal: space(3),
    paddingVertical: space(1),
    borderRadius: RADII.round,
  },
  candlePrices: {
    minWidth: space(37),
    paddingHorizontal: space(3.5),
    paddingVertical: space(2),
    borderRadius: RADII.card,
  },
  place: { position: 'absolute', left: 0, right: 0, pointerEvents: 'none' },
  beside: { flexShrink: 1 },
  price: { flexDirection: 'row', justifyContent: 'space-between', gap: space(2) },
});
