import type { Stock } from '@mini-trading/shared';
import { COLORS } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { StockLogo } from '@/components/shared/stock-logo';
import { Text } from '@/components/shared/text';
import { space } from '@/theme';
import { StarButton } from './star-button';

export function StockHeader({ stock }: { stock: Stock }) {
  return (
    <View style={styles.header}>
      <StockLogo symbol={stock.symbol} size={space(12)} />
      <View style={styles.name}>
        <Text
          accessibilityRole="header"
          size="name"
          font="heading"
          color={COLORS.brand}
          numberOfLines={1}
        >
          {stock.name}
        </Text>
        <Text size="label" color={COLORS.muted}>
          {stock.symbol} · {stock.exchange}
        </Text>
      </View>
      <StarButton symbol={stock.symbol} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: space(3) },
  name: { flex: 1 },
});
