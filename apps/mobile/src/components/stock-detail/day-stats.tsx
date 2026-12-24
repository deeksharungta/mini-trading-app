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
      {Object.entries(stats).map(([label, price], index) => (
        <View key={label} accessible style={[styles.stat, index > 0 && styles.divider]}>
          <Text size="label" color={COLORS.muted} style={styles.label}>
            {label}
          </Text>
          <Text size="link" font="semibold" numberOfLines={1} adjustsFontSizeToFit>
            {formatPrice(price)}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  stats: { ...CARD, flexDirection: 'row', paddingVertical: space(4) },
  stat: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space(1),
    paddingHorizontal: space(2),
  },
  divider: { borderLeftWidth: 1, borderColor: COLORS.line },
  label: { textAlign: 'center' },
});
