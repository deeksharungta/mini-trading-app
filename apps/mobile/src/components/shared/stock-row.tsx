import type { Stock } from '@mini-trading/shared';
import { memo } from 'react';
import { useStockSummary } from '@/hooks/use-stock-summary';
import { RowLayout } from './row-layout';
import { Sparkline } from './sparkline';

interface StockRowProps {
  stock: Stock;
  hasChart: boolean;
}

export const StockRow = memo(function StockRow({ stock, hasChart }: StockRowProps) {
  const { quote, change, label } = useStockSummary(stock);
  return (
    <RowLayout
      stock={stock}
      price={quote.price}
      change={change}
      label={label}
      chart={hasChart && <Sparkline quote={quote} change={change} />}
    />
  );
});
