'use client';

import type { DetailsResponse } from '@mini-trading/shared';
import { useStocks } from '@mini-trading/shared/client';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { StarIcon } from '@/components/shared/star-icon';
import { StockLogo } from '@/components/shared/stock-logo';
import { Message } from '@/components/ui/message';
import { LostDot } from '@/components/ui/pictures';
import { useStarPress } from '@/hooks/use-star-press';
import { DetailSkeleton } from './skeletons';
import { StockFacts } from './stock-facts';
import { StockLayout } from './stock-layout';
import { StockPanel } from './stock-panel';

const WATCH_LABEL = 'col-start-1 row-start-1 transition duration-300';

interface StockDetailProps {
  symbol: string;
  firstDetails?: Promise<DetailsResponse | undefined>;
}

// A stock opened from the list is already known, so it shows without waiting for the server.
export function StockFromAddress({ firstDetails }: Pick<StockDetailProps, 'firstDetails'>) {
  const params = useParams<{ symbol: string }>();
  // Next.js keeps the page you leave, so it would read the next page's address.
  const [symbol] = useState(() => params.symbol.toUpperCase());
  return <StockDetail symbol={symbol} firstDetails={firstDetails} />;
}

export function StockDetail({ symbol, firstDetails }: StockDetailProps) {
  const { stocks, isError, refetch } = useStocks();
  if (!stocks) {
    if (!isError) return <DetailSkeleton />;
    return <Message title="Couldn't load this stock" button={{ onPress: refetch }} />;
  }

  const stock = stocks.find((item) => item.symbol === symbol);
  if (!stock) {
    return (
      <Message
        title="Stock not found"
        text={`We don't have a stock with the symbol ${symbol}.`}
        button={{ label: 'See all stocks', href: '/' }}
        picture={<LostDot />}
      />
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
      facts={<StockFacts stock={stock} firstDetails={firstDetails} />}
    />
  );
}

// Smaller screens show only the star, which leaves room for the stock's name.
function WatchButton({ symbol }: { symbol: string }) {
  const { isWatched, handleClick } = useStarPress(symbol);

  return (
    <button
      onClick={handleClick}
      className={`relative flex size-11 shrink-0 items-center justify-center gap-2 rounded-lg border bg-card text-sm font-semibold text-brand transition active:scale-97 lg:w-auto lg:pr-4 lg:pl-3 ${isWatched ? 'border-star/50 hover:border-star' : 'border-line hover:border-brand'}`}
    >
      <span className="absolute inset-0 overflow-hidden rounded-lg">
        <span
          className={`absolute top-1/2 left-6 -mt-48 -ml-48 size-96 rounded-full bg-star-tint transition-transform duration-300 ${isWatched ? '' : 'scale-0'}`}
        />
      </span>
      <StarIcon isWatched={isWatched} className="size-5.5" />
      <span className="relative grid overflow-hidden max-lg:sr-only">
        <span
          aria-hidden={isWatched}
          className={`${WATCH_LABEL} ${isWatched ? '-translate-y-full opacity-0' : ''}`}
        >
          Add to watchlist
        </span>
        <span
          aria-hidden={!isWatched}
          className={`${WATCH_LABEL} ${isWatched ? '' : 'translate-y-full opacity-0'}`}
        >
          In your watchlist
        </span>
      </span>
    </button>
  );
}
