import type { Stock } from '@mini-trading/shared';
import { COLORS } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { StockLogo } from '@/components/shared/stock-logo';
import { Text } from '@/components/shared/text';
import { LOGO_SIZE, space } from '@/theme';

export function StockName({ stock }: { stock: Stock }) {
  return (
    <View style={styles.stock}>
      <StockLogo symbol={stock.symbol} size={LOGO_SIZE} />
      <View style={styles.name}>
        <Text
          accessibilityRole="header"
          size="name"
          font="heading"
          color={COLORS.brand}
          numberOfLines={2}
        >
          {stock.name}
        </Text>
        <Text size="label" color={COLORS.muted} numberOfLines={1}>
          {stock.symbol} · {stock.exchange}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stock: { flexDirection: 'row', alignItems: 'center', gap: space(3) },
  name: { flex: 1, gap: space(0.5) },
});
