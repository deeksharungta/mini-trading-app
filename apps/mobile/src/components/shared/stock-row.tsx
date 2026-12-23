import type { Stock } from '@mini-trading/shared';
import { COLORS } from '@mini-trading/shared/client';
import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useStockSummary } from '@/hooks/use-stock-summary';
import { space } from '@/theme';
import { LivePrice } from './live-price';
import { PercentChange } from './percent-change';
import { Sparkline } from './sparkline';
import { StockLink } from './stock-link';
import { StockLogo } from './stock-logo';
import { Text } from './text';

export const StockRow = memo(function StockRow({ stock }: { stock: Stock }) {
  const { quote, change, label } = useStockSummary(stock);
  return (
    <StockLink symbol={stock.symbol} label={label} style={rowStyles.row}>
      <StockLogo symbol={stock.symbol} size={space(10)} />
      <View style={rowStyles.name}>
        <Text size="row" font="semibold" numberOfLines={1}>
          {stock.name}
        </Text>
        <Text size="small" color={COLORS.muted}>
          {stock.symbol}
        </Text>
      </View>
      <Sparkline quote={quote} change={change} />
      <View style={rowStyles.price}>
        <LivePrice price={quote.price} />
        <PercentChange change={change} />
      </View>
    </StockLink>
  );
});

export const rowStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(2.5),
    paddingHorizontal: space(3.5),
    paddingVertical: space(3),
  },
  name: { flex: 1, gap: space(0.5) },
  price: { minWidth: space(17), alignItems: 'flex-end', gap: space(0.5) },
});
