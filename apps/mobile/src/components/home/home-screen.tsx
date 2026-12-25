import {
  useMovingStocks,
  useStocks,
  useWatchedStocks,
  useWatchlist,
  type Direction,
} from '@mini-trading/shared/client';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { NoStocks } from '@/components/shared/no-stocks';
import { StockList } from '@/components/shared/stock-list';
import { StockRow } from '@/components/shared/stock-row';
import { StockStrip } from '@/components/shared/stock-strip';
import { stripStyles } from '@/components/shared/strip-item';
import { Message } from '@/components/ui/message';
import { PillTabs } from '@/components/ui/pill-tabs';
import { SectionTitle } from '@/components/ui/section-title';
import { Skeleton } from '@/components/ui/skeleton';
import { LARGE_LOGO_SIZE, RADII, space } from '@/theme';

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

function WatchlistStrip() {
  const symbols = useWatchlist();
  const { isError } = useStocks();
  const stocks = useWatchedStocks();
  const isLoading = !stocks && !isError && symbols.length > 0;
  if (!isLoading && !stocks?.length) return null;
  return (
    <View style={styles.watchlist}>
      <SectionTitle title="Watchlist" />
      <StockStrip
        title="Your watchlist"
        stocks={stocks}
        text="name"
        empty={<LoadingItems count={symbols.length} />}
      />
    </View>
  );
}

function LoadingItems({ count }: { count: number }) {
  return Array.from({ length: count }, (_, index) => (
    <View key={index} style={[stripStyles.item, stripStyles.name]}>
      <Skeleton width={LARGE_LOGO_SIZE} height={LARGE_LOGO_SIZE} radius={RADII.round} />
      <View style={stripStyles.text}>
        <Skeleton width={space(12)} height={space(8)} />
      </View>
    </View>
  ));
}

const styles = StyleSheet.create({
  // The pill has space around it, so this lines it up with the page.
  filters: { width: space(66), marginLeft: -space(1), marginBottom: space(1) },
  watchlist: { paddingBottom: space(4) },
});
