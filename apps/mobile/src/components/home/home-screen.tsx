import { useMovingStocks, useStocks, type Direction } from '@mini-trading/shared/client';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { Message } from '@/components/shared/message';
import { NoStocks } from '@/components/shared/no-stocks';
import { PillTabs } from '@/components/shared/pill-tabs';
import { StockList } from '@/components/shared/stock-list';
import { StockRow } from '@/components/shared/stock-row';
import { space } from '@/theme';
import { WatchlistStrip } from './watchlist-strip';

const FILTERS = ['All', 'Rising', 'Falling'] as const;
type Filter = (typeof FILTERS)[number];
const DIRECTIONS: Record<Filter, Direction | undefined> = {
  All: undefined,
  Rising: 'up',
  Falling: 'down',
};

export function HomeScreen() {
  const [filter, setFilter] = useState<Filter>('All');
  const { stocks, isError } = useStocks();
  return (
    <StockList
      name={filter}
      stocks={useMovingStocks(stocks, DIRECTIONS[filter])}
      renderRow={(stock) => <StockRow stock={stock} hasChart />}
      header={
        <>
          <WatchlistStrip />
          {(stocks || !isError) && (
            <PillTabs
              options={FILTERS}
              selected={filter}
              onSelect={setFilter}
              style={styles.filters}
            />
          )}
        </>
      }
      empty={
        stocks?.length ? (
          <Message
            title={`No stocks are ${filter.toLowerCase()} today`}
            text="This updates as prices move."
          />
        ) : (
          <NoStocks />
        )
      }
    />
  );
}

const styles = StyleSheet.create({
  // The pill has space around it, so this lines it up with the page.
  filters: { width: space(66), marginLeft: -space(1), marginBottom: space(1) },
});
