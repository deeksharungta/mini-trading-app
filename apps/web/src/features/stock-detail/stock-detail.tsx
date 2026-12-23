'use client';

import { useStocks } from '@mini-trading/shared/client';
import Link from 'next/link';
import { LoadError } from '@/components/shared/load-error';
import { Message } from '@/components/shared/message';
import { StockLogo } from '@/components/shared/stock-logo';
import { DetailSkeleton } from './detail-skeleton';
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
      <Message title="Stock not found">
        We don&apos;t have a stock with the symbol {symbol}.{' '}
        <Link href="/" className="font-semibold text-brand underline">
          See all stocks
        </Link>
      </Message>
    );
  }

  return (
    <div className="h-full animate-enter">
      <StockLayout
        header={
          <>
            <StockLogo symbol={stock.symbol} className="size-12 lg:size-14" />
            <div className="min-w-0 flex-1">
              <h1 className="truncate font-heading text-xl leading-tight sm:text-2xl text-brand lg:text-3xl">
                {stock.name}
              </h1>
              <p className="text-sm text-muted">
                {stock.symbol} · {stock.exchange}
              </p>
            </div>
            <WatchButton symbol={stock.symbol} />
          </>
        }
        panel={<StockPanel stock={stock} />}
      />
    </div>
  );
}
