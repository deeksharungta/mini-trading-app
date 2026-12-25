import {
  COLORS,
  searchStocks,
  useRecentSearches,
  useSaveSearch,
  useSortByMove,
  useStocks,
} from '@mini-trading/shared/client';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { StockList } from '@/components/shared/stock-list';
import { StockRow } from '@/components/shared/stock-row';
import { StockStrip } from '@/components/shared/stock-strip';
import { Message } from '@/components/ui/message';
import { HeadShake } from '@/components/ui/pictures/head-shake';
import { SectionTitle } from '@/components/ui/section-title';
import { Tappable } from '@/components/ui/tappable';
import { Text } from '@/components/ui/text';
import { space } from '@/theme';
import { SearchBox } from './search-box';

const RECENT_TITLE = 'Recent searches';

const MOVES_SHOWN = 5;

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
          <Message
            title={`No match for “${query.trim()}”`}
            text="Check the spelling, or try a symbol like AAPL."
            button={{ label: 'Clear search', onPress: () => setQuery('') }}
            picture={<HeadShake />}
          />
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

// Sorted again each time the screen opens.
function useBiggestMoves() {
  const { stocks } = useStocks();
  const sortByMove = useSortByMove();
  const findMoves = useCallback(
    () => stocks && sortByMove(stocks).slice(0, MOVES_SHOWN),
    [stocks, sortByMove],
  );
  const [moves, setMoves] = useState(findMoves);
  useFocusEffect(useCallback(() => setMoves(findMoves()), [findMoves]));
  return moves;
}

function RecentSearches() {
  const { stocks, clear } = useRecentSearches();
  if (!stocks.length) return null;
  return (
    <View style={styles.recent}>
      <SectionTitle title={RECENT_TITLE}>
        <Tappable
          accessibilityRole="button"
          accessibilityLabel="Clear recent searches"
          onPress={clear}
          style={styles.clear}
        >
          <Text font="medium" color={COLORS.muted}>
            Clear
          </Text>
        </Tappable>
      </SectionTitle>
      <StockStrip title={RECENT_TITLE} stocks={stocks} text="symbol" />
    </View>
  );
}

const styles = StyleSheet.create({
  recent: { paddingBottom: space(4) },
  clear: { minHeight: space(11), justifyContent: 'center', paddingLeft: space(5) },
});
