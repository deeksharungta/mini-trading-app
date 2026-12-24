import {
  COLORS,
  formatPrice,
  formatTime,
  PERIOD_INFO,
  realTimeAt,
  type ChartPoint,
} from '@mini-trading/shared/client';
import type { Period } from '@mini-trading/shared';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { TooltipRenderProps } from 'react-native-livechart';
import { useAnimatedReaction } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { Text } from '@/components/shared/text';
import { CARD_SHADOW, RADII, space } from '@/theme';

interface ChartBubbleProps extends Pick<TooltipRenderProps, 'time' | 'value'> {
  line: ChartPoint[];
  period: Period;
}

export function ChartBubble({ time, value, line, period }: ChartBubbleProps) {
  const [point, setPoint] = useState({ time: 0, price: 0 });
  useAnimatedReaction(
    () => ({ time: time.get(), price: value.get() ?? 0 }),
    (next) => scheduleOnRN(setPoint, next),
  );
  return (
    // It stays invisible until it has a price. It can't be empty, because the chart measures it.
    <View style={[styles.bubble, { opacity: point.price ? 1 : 0 }]}>
      <Text font="semibold">{formatPrice(point.price)}</Text>
      <Text size="small" color={COLORS.muted}>
        {formatTime(realTimeAt(line, point.time * 1000), PERIOD_INFO[period].pointTime)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    gap: space(2),
    width: space(52),
    paddingVertical: space(1),
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: RADII.round,
    backgroundColor: COLORS.card,
    boxShadow: CARD_SHADOW,
  },
});
