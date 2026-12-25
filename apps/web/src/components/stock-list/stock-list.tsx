'use client';

import { searchStocks, useStocks, useWatchedStocks } from '@mini-trading/shared/client';
import { useParams, usePathname } from 'next/navigation';
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { CrashGuard } from '@/components/ui/crash-message';
import { LoadError } from '@/components/ui/load-error';
import { Message } from '@/components/ui/message';
import { DEFAULT_SYMBOL } from '@/lib/routes';
import { EmptyWatchlist } from './empty-watchlist';
import { ListSkeleton } from './list-skeleton';
import { ListTabs, type ListTab } from './list-tabs';
import { NoMatches } from './no-matches';
import { LIST_LAYOUT } from './row-layout';
import { SearchBox } from './search-box';
import { StockRow } from './stock-row';
import { WaitingRows } from './waiting-rows';

export function StockList() {
  const symbol = useParams<{ symbol?: string }>().symbol?.toUpperCase();
  const isHome = usePathname() === '/';
  const { stocks, isError, refetch } = useStocks();
  const watched = useWatchedStocks();
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<ListTab>('all');
  const savedScroll = useRef(0);
  const section = useRef<HTMLElement>(null);

  // On small screens a stock covers the list. It opens at its top, and coming back returns to the same place.
  useLayoutEffect(() => {
    if (savedScroll.current) window.scrollTo(0, isHome ? savedScroll.current : 0);
  }, [isHome]);

  // Search and the tabs stay on screen, so they can be used from far down a long list.
  function scrollToFirstRow() {
    window.scrollTo(0, Math.min(window.scrollY, section.current?.offsetTop ?? 0));
  }

  function search(text: string) {
    setQuery(text);
    scrollToFirstRow();
  }

  function selectTab(next: ListTab) {
    setTab(next);
    scrollToFirstRow();
  }

  const matches = searchStocks(stocks ?? [], query);
  const found = tab === 'all' ? matches : matches.filter((stock) => watched?.includes(stock));

  function renderStocks() {
    if (!stocks) {
      if (!isError) return <ListSkeleton />;
      return <LoadError title="Couldn't load stocks" picture={<WaitingRows />} onRetry={refetch} />;
    }
    if (stocks.length === 0) {
      return (
        <Message title="No stocks to show" picture={<WaitingRows />}>
          <p>They will appear here when they are available.</p>
        </Message>
      );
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
      // The key replays the row animation. The scroll margin keeps a focused row clear of the search bar.
      <ul
        key={tab}
        className={`${LIST_LAYOUT} **:scroll-mt-48 split:**:scroll-mt-3`}
        onKeyDown={moveWithArrowKeys}
        onClick={() => (savedScroll.current = window.scrollY)}
      >
        {found.map((stock) => (
          <StockRow
            key={stock.symbol}
            stock={stock}
            isSelected={stock.symbol === (isHome ? DEFAULT_SYMBOL : symbol)}
            isCurrentPage={stock.symbol === symbol}
          />
        ))}
      </ul>
    );
  }

  return (
    <section
      ref={section}
      aria-labelledby="stocks-title"
      className={`${isHome ? 'flex' : 'hidden'} h-full flex-col @container split:flex`}
    >
      <h2 id="stocks-title" className="sr-only">
        Stocks
      </h2>
      <div className="sticky top-0 z-20 border-b border-line bg-card pt-4 lg:pt-5">
        <SearchBox value={query} onChange={search} />
        <ListTabs selected={tab} onSelect={selectTab} watchlistCount={watched?.length} />
      </div>
      <div className="relative min-h-0 flex-1 floating-scrollbar">
        <div className="split:h-full split:overflow-y-auto">
          <CrashGuard>{renderStocks()}</CrashGuard>
        </div>
      </div>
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
