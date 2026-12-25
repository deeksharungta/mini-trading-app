import { COLORS, searchStocks, useStocks } from '@mini-trading/shared/client';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { StockList } from '@/components/shared/stock-list';
import { StockRow } from '@/components/shared/stock-row';
import { Text } from '@/components/shared/text';
import { space } from '@/theme';
import { NoMatches } from './no-matches';
import { SearchBox } from './search-box';

export function SearchScreen() {
  const { stocks } = useStocks();
  const [query, setQuery] = useState('');
  const matches = stocks && searchStocks(stocks, query);
  const count = matches?.length ?? 0;
  return (
    <>
      <SearchBox value={query} onChange={setQuery} />
      <StockList
        stocks={matches}
        renderRow={(stock) => <StockRow stock={stock} hasChart />}
        header={
          count > 0 ? (
            <Text size="label" color={COLORS.muted} style={styles.count}>
              {count} {count === 1 ? 'stock' : 'stocks'}
            </Text>
          ) : undefined
        }
        empty={<NoMatches query={query} onClear={() => setQuery('')} />}
      />
    </>
  );
}

const styles = StyleSheet.create({
  count: { paddingHorizontal: space(0.5), paddingVertical: space(2.5) },
});
