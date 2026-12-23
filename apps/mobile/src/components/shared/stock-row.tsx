import type { Stock } from '@mini-trading/shared';
import {
  changeBetween,
  COLORS,
  formatPercent,
  formatPrice,
  useQuote,
} from '@mini-trading/shared/client';
import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { ENTER, space } from '@/theme';
import { LivePrice } from './live-price';
import { PercentChange } from './percent-change';
import { Sparkline } from './sparkline';
import { StockLogo } from './stock-logo';
import { Text } from './text';

export const StockRow = memo(function StockRow({ stock }: { stock: Stock }) {
  const quote = useQuote(stock);
  const change = changeBetween(quote.previousClose, quote.price);
  return (
    <Animated.View
      entering={ENTER}
      accessible
      accessibilityLabel={`${stock.name}, ${formatPrice(quote.price)}, ${change.direction} ${formatPercent(change.percent)} today`}
      style={rowStyles.row}
    >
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
    </Animated.View>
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
