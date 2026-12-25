import type { Stock } from '@mini-trading/shared';
import { COLORS, usePeriod, useRisingSummary, useWatchedStocks } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { PeriodTabs } from '@/components/shared/period-tabs';
import { StockList } from '@/components/shared/stock-list';
import { Text } from '@/components/shared/text';
import { useAppNavigation } from '@/hooks/use-app-navigation';
import { space } from '@/theme';
import { EmptyWatchlist } from './empty-watchlist';
import { WatchlistRow } from './watchlist-row';

export function WatchlistScreen() {
  const navigation = useAppNavigation();
  const { period } = usePeriod();
  const stocks = useWatchedStocks();
  return (
    <StockList
      stocks={stocks}
      renderRow={(stock) => <WatchlistRow stock={stock} period={period} />}
      header={stocks?.length ? <WatchlistTop stocks={stocks} /> : undefined}
      empty={<EmptyWatchlist onBrowse={() => navigation.navigate('Home')} />}
    />
  );
}

function WatchlistTop({ stocks }: { stocks: Stock[] }) {
  const { period } = usePeriod();
  const summary = useRisingSummary(stocks, period);
  return (
    <View style={styles.top}>
      {/* A space keeps the line's height while the period loads. */}
      <Text size="link" color={COLORS.muted}>
        {summary ?? ' '}
      </Text>
      <PeriodTabs />
    </View>
  );
}

const styles = StyleSheet.create({
  top: { gap: space(3), paddingBottom: space(2) },
});
