import type { Stock } from '@mini-trading/shared';
import { COLORS, formatPrice, useQuote } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/shared/text';
import { CARD, space } from '@/theme';

export function DayStats({ stock }: { stock: Stock }) {
  const { previousClose, high, low } = useQuote(stock);
  const stats = { 'Previous close': previousClose, High: high, Low: low };
  return (
    <View style={styles.stats}>
      <Text accessibilityRole="header" size="row" font="semibold">
        Stats
      </Text>
      {Object.entries(stats).map(([label, price]) => (
        <View key={label} accessible style={styles.stat}>
          <Text color={COLORS.muted}>{label}</Text>
          <Text font="semibold">{formatPrice(price)}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  stats: { ...CARD, gap: space(3), padding: space(4) },
  stat: { flexDirection: 'row', justifyContent: 'space-between' },
});
