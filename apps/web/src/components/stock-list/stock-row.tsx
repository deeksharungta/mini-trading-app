import type { Stock } from '@mini-trading/shared';
import { changeBetween, useQuote } from '@mini-trading/shared/client';
import Link from 'next/link';
import { memo } from 'react';
import { LivePrice } from '@/components/shared/live-price';
import { PercentChange } from '@/components/shared/percent-change';
import { StockLogo } from '@/components/shared/stock-logo';
import { stockPath } from '@/lib/routes';
import { ROW_LAYOUT } from './row-layout';
import { Sparkline } from './sparkline';
import { StarToggle } from './star-toggle';

interface StockRowProps {
  stock: Stock;
  isSelected: boolean;
  isCurrentPage: boolean;
}

export const StockRow = memo(function StockRow({
  stock,
  isSelected,
  isCurrentPage,
}: StockRowProps) {
  const quote = useQuote(stock);
  const change = changeBetween(quote.previousClose, quote.price);
  return (
    <li
      className={`group relative animate-enter has-[a:active]:bg-tint ${ROW_LAYOUT} ${isSelected ? 'split:bg-tint split:inset-shadow-selected' : 'hover:bg-page'}`}
    >
      <StockLogo symbol={stock.symbol} className="size-10" />
      <div className="min-w-0">
        <Link
          href={stockPath(stock.symbol)}
          aria-current={isCurrentPage ? 'page' : undefined}
          className="block truncate text-row font-semibold outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-gain"
        >
          {stock.name}
        </Link>
        <p className="text-xs text-muted">{stock.symbol}</p>
      </div>
      <div className="@max-phone:hidden">
        <Sparkline quote={quote} change={change} />
      </div>
      <div className="text-right text-label font-medium @max-tight:col-start-2 @max-tight:text-left">
        <LivePrice price={quote.price} className="text-row font-semibold" />
        <PercentChange change={change} />
      </div>
      <StarToggle stock={stock} />
    </li>
  );
});
