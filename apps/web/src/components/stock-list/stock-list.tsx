'use client';

import { searchStocks, useStocks, useWatchlist } from '@mini-trading/shared/client';
import { useParams } from 'next/navigation';
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { LoadError } from '@/components/shared/load-error';
import { DEFAULT_SYMBOL } from '@/lib/routes';
import { EmptyWatchlist } from './empty-watchlist';
import { ListSkeleton } from './list-skeleton';
import { ListTabs, type ListTab } from './list-tabs';
import { NoMatches } from './no-matches';
import { SearchBox } from './search-box';
import { StockRow } from './stock-row';

export function StockList() {
  const symbol = useParams<{ symbol?: string }>().symbol?.toUpperCase();
  const { stocks, isError, refetch } = useStocks();
  const watchlist = useWatchlist();
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<ListTab>('all');
  const savedScroll = useRef(0);

  // On small screens a stock covers the list, so coming back returns to the same place.
  useLayoutEffect(() => {
    if (!symbol && savedScroll.current) window.scrollTo(0, savedScroll.current);
  }, [symbol]);

  const watched = stocks?.filter((stock) => watchlist.includes(stock.symbol));
  const matches = searchStocks(stocks ?? [], query);
  const found = tab === 'all' ? matches : matches.filter((stock) => watched?.includes(stock));

  function renderStocks() {
    if (!stocks) {
      if (!isError) return <ListSkeleton />;
      return <LoadError title="Couldn't load stocks" onRetry={refetch} />;
    }
    if (tab === 'watchlist' && watched?.length === 0) {
      return <EmptyWatchlist onBrowse={() => setTab('all')} />;
    }
    if (found.length === 0) {
      return (
        <NoMatches
          query={query}
          isInAllStocks={matches.length > 0}
          onSearchAll={() => setTab('all')}
          onClear={() => setQuery('')}
        />
      );
    }
    return (
      <ul onKeyDown={moveWithArrowKeys} onClick={() => (savedScroll.current = window.scrollY)}>
        {found.map((stock) => (
          <StockRow
            key={stock.symbol}
            stock={stock}
            isSelected={stock.symbol === (symbol ?? DEFAULT_SYMBOL)}
            isCurrentPage={stock.symbol === symbol}
          />
        ))}
      </ul>
    );
  }

  return (
    <section
      aria-label="Stocks"
      className={`${symbol ? 'hidden' : 'flex'} h-full flex-col pt-4 lg:flex lg:pt-5`}
    >
      <SearchBox value={query} onChange={setQuery} />
      <ListTabs selected={tab} onSelect={setTab} watchlistCount={watched?.length} />
      <div className="min-h-0 flex-1 border-t border-line lg:overflow-y-auto">{renderStocks()}</div>
    </section>
  );
}

function moveWithArrowKeys(event: KeyboardEvent<HTMLUListElement>) {
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  const links = [...event.currentTarget.querySelectorAll('a')];
  const current = links.findIndex((link) => link === document.activeElement);
  if (!step || current === -1) return;
  event.preventDefault();
  links[current + step]?.focus();
}
