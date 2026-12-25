import { searchStocks, useStocks } from '@mini-trading/shared/client';
import { useState } from 'react';
import { SectionTitle } from '@/components/shared/section-title';
import { StockList } from '@/components/shared/stock-list';
import { StockRow } from '@/components/shared/stock-row';
import { useBiggestMoves } from '@/hooks/use-biggest-moves';
import { NoMatches } from './no-matches';
import { RecentlyViewed } from './recently-viewed';
import { SearchBox } from './search-box';

export function SearchScreen() {
  const { stocks } = useStocks();
  const moves = useBiggestMoves();
  const [query, setQuery] = useState('');
  const isSearching = query.trim() !== '';
  return (
    <>
      <SearchBox value={query} onChange={setQuery} />
      <StockList
        name={isSearching ? 'results' : 'moves'}
        stocks={isSearching ? stocks && searchStocks(stocks, query) : moves}
        renderRow={(stock) => <StockRow stock={stock} hasChart={isSearching} />}
        header={isSearching ? undefined : <SearchStart />}
        empty={<NoMatches query={query} onClear={() => setQuery('')} />}
      />
    </>
  );
}

function SearchStart() {
  return (
    <>
      <RecentlyViewed />
      <SectionTitle title="Biggest moves today" />
    </>
  );
}
