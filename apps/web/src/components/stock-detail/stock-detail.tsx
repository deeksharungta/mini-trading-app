'use client';

import { useStocks } from '@mini-trading/shared/client';
import { LoadError } from '@/components/shared/load-error';
import { NotFound } from '@/components/shared/not-found';
import { StockLogo } from '@/components/shared/stock-logo';
import { DetailSkeleton } from './detail-skeleton';
import { StockFacts } from './stock-facts';
import { StockLayout } from './stock-layout';
import { StockPanel } from './stock-panel';
import { WatchButton } from './watch-button';

export function StockDetail({ symbol }: { symbol: string }) {
  const { stocks, isError, refetch } = useStocks();
  if (!stocks) {
    if (!isError) return <DetailSkeleton />;
    return <LoadError title="Couldn't load this stock" onRetry={refetch} />;
  }

  const stock = stocks.find((item) => item.symbol === symbol);
  if (!stock) {
    return (
      <NotFound title="Stock not found" text={`We don't have a stock with the symbol ${symbol}.`} />
    );
  }

  return (
    <StockLayout
      header={
        <>
          <StockLogo symbol={stock.symbol} className="size-12 @max-tight:hidden lg:size-14" />
          <div className="min-w-0 flex-1">
            <h1
              title={stock.name}
              className="line-clamp-2 wrap-anywhere font-heading font-bold text-xl leading-tight sm:text-2xl text-brand lg:text-3xl"
            >
              {stock.name}
            </h1>
            <p className="truncate text-sm text-muted">
              {stock.symbol} · {stock.exchange}
            </p>
          </div>
          <WatchButton symbol={stock.symbol} />
        </>
      }
      panel={<StockPanel stock={stock} />}
      facts={<StockFacts stock={stock} />}
    />
  );
}
