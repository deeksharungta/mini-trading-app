import type { Period, Stock } from '@mini-trading/shared';
import { changeOver, useHistory, useQuote } from '@mini-trading/shared/client';
import { useIsFocused } from '@react-navigation/native';
import { memo } from 'react';
import { RowLayout } from '@/components/shared/row-layout';
import { Sparkline } from '@/components/shared/sparkline';
import { stockLabel } from '@/lib/stock-label';
import { WIDE_SPARKLINE } from '@/theme';

interface WatchlistRowProps {
  stock: Stock;
  period: Period;
}

export const WatchlistRow = memo(function WatchlistRow({ stock, period }: WatchlistRowProps) {
  const quote = useQuote(stock, !useIsFocused());
  const { data, isPending } = useHistory(stock.symbol, period);
  const change = changeOver(period, quote, data);
  return (
    <RowLayout
      stock={stock}
      price={quote.price}
      change={change}
      label={stockLabel(stock, quote.price, period, change)}
      isLoading={isPending}
      chart={<Sparkline quote={quote} change={change} period={period} {...WIDE_SPARKLINE} />}
    />
  );
});
