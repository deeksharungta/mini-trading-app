import type { Stock } from '@mini-trading/shared';
import { memo } from 'react';
import { StyleSheet } from 'react-native';
import { useStockSummary } from '@/hooks/use-stock-summary';
import { LARGE_LOGO_SIZE, space } from '@/theme';
import { PercentChange } from './percent-change';
import { StockLink } from './stock-link';
import { StockLogo } from './stock-logo';
import { Text } from '@/components/ui/text';

interface StripItemProps {
  stock: Stock;
  text: 'name' | 'symbol';
}

export const StripItem = memo(function StripItem({ stock, text }: StripItemProps) {
  const { change, label } = useStockSummary(stock);
  return (
    <StockLink symbol={stock.symbol} label={label} style={[stripStyles.item, stripStyles[text]]}>
      <StockLogo symbol={stock.symbol} size={LARGE_LOGO_SIZE} />
      <Text font="semibold" numberOfLines={1} style={stripStyles.text}>
        {stock[text]}
      </Text>
      <PercentChange change={change} />
    </StockLink>
  );
});

export const stripStyles = StyleSheet.create({
  item: { alignItems: 'center', gap: space(0.5), paddingHorizontal: space(0.5) },
  name: { width: space(23) },
  symbol: { width: space(18.5) },
  text: { marginTop: space(2) },
});
