import type { Quote, Stock } from '@mini-trading/shared';
import {
  changeBetween,
  CHART_COLORS,
  sparklinePath,
  useListHistory,
  useQuote,
  type Change,
} from '@mini-trading/shared/client';
import Link from 'next/link';
import { memo } from 'react';
import { LivePrice, PercentChange } from '@/components/shared/price';
import { StarIcon } from '@/components/shared/star-icon';
import { StockLogo } from '@/components/shared/stock-logo';
import { FadeFill } from '@/components/ui/fade-fill';
import { LineSkeleton, Shimmer } from '@/components/ui/skeleton';
import { useStarPress } from '@/hooks/use-star-press';
import { stockPath } from '@/lib/constants';

const SPARKLINE_WIDTH = 68;
const SPARKLINE_HEIGHT = 28;
const SPARKLINE_LINE = 22;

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
      className={`group relative animate-enter has-[a:active]:bg-tint stock-row ${isSelected ? 'split:bg-tint split:inset-shadow-selected' : 'hover:bg-page'}`}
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

// Touch screens can't hover, so the star is always visible there.
function StarToggle({ stock }: { stock: Stock }) {
  const { isWatched, handleClick } = useStarPress(stock.symbol);

  return (
    <button
      onClick={handleClick}
      aria-pressed={isWatched}
      aria-label={`${stock.name} in watchlist`}
      className="relative z-10 grid size-11 place-items-center @max-tight:col-start-3 @max-tight:row-start-1 rounded-full text-muted group-hover:opacity-100 hover:bg-star-tint focus-visible:opacity-100 aria-pressed:opacity-100 pointer-fine:opacity-0"
    >
      <StarIcon isWatched={isWatched} className="size-4.5" />
    </button>
  );
}

function Sparkline({ quote, change }: { quote: Quote; change: Change }) {
  const { points, isPending } = useListHistory(quote.symbol, '1D');
  if (isPending) {
    return (
      <div className="relative overflow-hidden">
        <LineSkeleton className="h-7 w-full text-line group-even:-scale-x-100" />
        <Shimmer />
      </div>
    );
  }
  if (!points?.length) return <span />;
  const prices = [...points.map((point) => point.price), quote.price];
  const line = sparklinePath(prices, SPARKLINE_WIDTH, SPARKLINE_LINE);
  return (
    <svg
      viewBox={`0 -1 ${SPARKLINE_WIDTH} ${SPARKLINE_HEIGHT}`}
      aria-hidden="true"
      className="h-7 w-full"
      style={{ color: CHART_COLORS[change.direction] }}
    >
      <FadeFill shape={`${line}L${SPARKLINE_WIDTH} ${SPARKLINE_HEIGHT}L0 ${SPARKLINE_HEIGHT}Z`} />
      <path d={line} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" />
    </svg>
  );
}
