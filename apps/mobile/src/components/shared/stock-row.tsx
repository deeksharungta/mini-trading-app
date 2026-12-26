import type { Period, Stock } from '@mini-trading/shared';
import { COLORS, type OpenedFrom } from '@mini-trading/shared/client';
import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/text';
import { ROW_GAP, useRowSpace } from '@/hooks/use-space';
import { useStockSummary } from '@/hooks/use-stock-summary';
import { LOGO_SIZE, space } from '@/theme';
import { LivePrice, OptionalChange } from './price';
import { Sparkline, type SparklineSize } from './sparkline';
import { StockLink } from './stock-link';
import { StockLogo } from './stock-logo';

interface StockRowProps {
  stock: Stock;
  from: OpenedFrom;
  period?: Period;
  chart?: SparklineSize;
  onOpen?: (symbol: string) => void;
}

export const StockRow = memo(function StockRow({
  stock,
  from,
  period = '1D',
  chart,
  onOpen,
}: StockRowProps) {
  const { price: minWidth } = useRowSpace();
  const { quote, change, isLoading, label } = useStockSummary(stock, period);
  return (
    <StockLink
      symbol={stock.symbol}
      label={label}
      from={from}
      onOpen={onOpen}
      style={rowStyles.row}
    >
      <StockLogo symbol={stock.symbol} size={LOGO_SIZE} />
      <View style={rowStyles.name}>
        <Text size="link" font="semibold" numberOfLines={1}>
          {stock.name}
        </Text>
        <Text size="label" color={COLORS.muted} numberOfLines={1}>
          {stock.symbol}
        </Text>
      </View>
      {chart && <Sparkline quote={quote} change={change} period={period} size={chart} />}
      <View style={[rowStyles.price, { minWidth }]}>
        <LivePrice price={quote.price} size="link" />
        <OptionalChange change={change} isLoading={isLoading} />
      </View>
    </StockLink>
  );
});

export const rowStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ROW_GAP,
    paddingVertical: space(3),
  },
  name: { flex: 1, gap: space(0.5) },
  price: { minWidth: space(19), alignItems: 'flex-end', gap: space(0.5) },
});
