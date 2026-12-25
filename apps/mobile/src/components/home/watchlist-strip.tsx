import { useStocks, useWatchedStocks, useWatchlist } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { SectionTitle } from '@/components/shared/section-title';
import { Skeleton } from '@/components/shared/skeleton';
import { StockStrip } from '@/components/shared/stock-strip';
import { stripStyles } from '@/components/shared/strip-item';
import { LARGE_LOGO_SIZE, RADII, space } from '@/theme';

export function WatchlistStrip() {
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

const styles = StyleSheet.create({ watchlist: { paddingBottom: space(4) } });
