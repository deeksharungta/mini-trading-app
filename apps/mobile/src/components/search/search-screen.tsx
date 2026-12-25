import { searchStocks, useSaveSearch, useStocks } from '@mini-trading/shared/client';
import { useState } from 'react';
import { NoStocks } from '@/components/shared/no-stocks';
import { SectionTitle } from '@/components/shared/section-title';
import { StockList } from '@/components/shared/stock-list';
import { StockRow } from '@/components/shared/stock-row';
import { useBiggestMoves } from '@/hooks/use-biggest-moves';
import { NoMatches } from './no-matches';
import { RecentSearches } from './recent-searches';
import { SearchBox } from './search-box';

export function SearchScreen() {
  const { stocks } = useStocks();
  const moves = useBiggestMoves();
  const saveSearch = useSaveSearch();
  const [query, setQuery] = useState('');
  const isSearching = query.trim() !== '';
  return (
    <>
      <SearchBox value={query} onChange={setQuery} />
      <StockList
        name={isSearching ? 'results' : 'moves'}
        stocks={isSearching ? stocks && searchStocks(stocks, query) : moves}
        renderRow={(stock) => (
          <StockRow
            stock={stock}
            hasChart={isSearching}
            onOpen={isSearching ? saveSearch : undefined}
          />
        )}
        header={isSearching || !stocks?.length ? undefined : <SearchStart />}
        empty={
          stocks?.length ? <NoMatches query={query} onClear={() => setQuery('')} /> : <NoStocks />
        }
      />
    </>
  );
}

function SearchStart() {
  return (
    <>
      <RecentSearches />
      <SectionTitle title="Biggest moves today" />
    </>
  );
}
