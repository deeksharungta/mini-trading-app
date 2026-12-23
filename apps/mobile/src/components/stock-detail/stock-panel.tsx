import type { Stock } from '@mini-trading/shared';
import { COLORS, formatAmount } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { PriceStatus } from '@/components/layout/price-status';
import { LivePrice } from '@/components/shared/live-price';
import { PercentChange } from '@/components/shared/percent-change';
import { Text } from '@/components/shared/text';
import { useStockSummary } from '@/hooks/use-stock-summary';
import { CARD, space } from '@/theme';

export function StockPanel({ stock }: { stock: Stock }) {
  const { quote, change, label } = useStockSummary(stock);
  return (
    <View style={styles.panel}>
      <View accessible accessibilityLabel={label}>
        <LivePrice price={quote.price} size="price" />
        <View style={styles.change}>
          <Text font="semibold">{formatAmount(change.amount)}</Text>
          <PercentChange change={change} size="body" />
          <Text color={COLORS.muted}>today</Text>
        </View>
      </View>
      <PriceStatus />
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { ...CARD, gap: space(2), padding: space(4) },
  change: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: space(2) },
});
