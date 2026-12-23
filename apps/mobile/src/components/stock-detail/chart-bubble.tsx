import { COLORS, formatPrice, formatTime, PERIOD_INFO } from '@mini-trading/shared/client';
import type { Period } from '@mini-trading/shared';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { TooltipRenderProps } from 'react-native-livechart';
import { useAnimatedReaction } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { Text } from '@/components/shared/text';
import { RADII, space } from '@/theme';

interface ChartBubbleProps extends Pick<TooltipRenderProps, 'time' | 'value'> {
  period: Period;
}

export function ChartBubble({ time, value, period }: ChartBubbleProps) {
  const [point, setPoint] = useState({ time: 0, price: 0 });
  useAnimatedReaction(
    () => ({ time: time.get(), price: value.get() ?? 0 }),
    (next) => scheduleOnRN(setPoint, next),
  );
  return (
    // It stays invisible until it has a price. It can't be empty, because the chart measures it.
    <View style={[styles.bubble, { opacity: point.price ? 1 : 0 }]}>
      <Text size="tab" color={COLORS.card} style={styles.time}>
        {formatTime(point.time * 1000, PERIOD_INFO[period].pointTime)}
      </Text>
      <Text font="semibold" color={COLORS.card}>
        {formatPrice(point.price)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    width: space(32),
    alignItems: 'center',
    paddingVertical: space(1.5),
    borderRadius: RADII.input,
    backgroundColor: COLORS.brand,
  },
  time: { opacity: 0.8 },
});
