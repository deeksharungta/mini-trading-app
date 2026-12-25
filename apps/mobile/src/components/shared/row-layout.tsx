import type { Stock } from '@mini-trading/shared';
import { COLORS, type Change } from '@mini-trading/shared/client';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { ROW_GAP, useRowSpace } from '@/hooks/use-row-space';
import { LOGO_SIZE, space } from '@/theme';
import { LivePrice } from './live-price';
import { OptionalChange } from './optional-change';
import { StockLink } from './stock-link';
import { StockLogo } from './stock-logo';
import { Text } from '@/components/ui/text';

interface RowLayoutProps {
  stock: Stock;
  price: number;
  change?: Change;
  label: string;
  chart?: ReactNode;
  isLoading?: boolean;
  onOpen?: (symbol: string) => void;
}

export function RowLayout({
  stock,
  price,
  change,
  label,
  chart,
  isLoading,
  onOpen,
}: RowLayoutProps) {
  const { price: minWidth } = useRowSpace();
  return (
    <StockLink symbol={stock.symbol} label={label} onOpen={onOpen} style={rowStyles.row}>
      <StockLogo symbol={stock.symbol} size={LOGO_SIZE} />
      <View style={rowStyles.name}>
        <Text size="link" font="semibold" numberOfLines={1}>
          {stock.name}
        </Text>
        <Text size="label" color={COLORS.muted} numberOfLines={1}>
          {stock.symbol}
        </Text>
      </View>
      {chart}
      <View style={[rowStyles.price, { minWidth }]}>
        <LivePrice price={price} size="link" />
        <OptionalChange change={change} isLoading={isLoading} />
      </View>
    </StockLink>
  );
}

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
