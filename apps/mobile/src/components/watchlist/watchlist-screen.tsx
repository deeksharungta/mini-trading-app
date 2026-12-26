import type { Period, Stock } from '@mini-trading/shared';
import { COLORS, usePeriod, useRisingSummary, useWatchedStocks } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { PeriodTabs } from '@/components/shared/period-tabs';
import { StockList } from '@/components/shared/stock-list';
import { StockRow } from '@/components/shared/stock-row';
import { Message } from '@/components/ui/message';
import { TapTheStar } from '@/components/ui/pictures/tap-the-star';
import { Text } from '@/components/ui/text';
import { useAppNavigation } from '@/hooks/use-app-navigation';
import { space, WIDE_SPARKLINE } from '@/theme';

export function WatchlistScreen() {
  const navigation = useAppNavigation();
  const { period } = usePeriod();
  const stocks = useWatchedStocks();
  return (
    <StockList
      stocks={stocks}
      renderRow={(stock) => (
        <StockRow stock={stock} from="watchlist" period={period} chart={WIDE_SPARKLINE} />
      )}
      header={stocks?.length ? <WatchlistTop stocks={stocks} period={period} /> : undefined}
      empty={
        <Message
          title="Your watchlist is empty"
          text="Star the stocks you follow, and their live prices will show up here."
          button={{ label: 'Browse all stocks', onPress: () => navigation.navigate('Home') }}
          picture={<TapTheStar />}
        />
      }
    />
  );
}

function WatchlistTop({ stocks, period }: { stocks: Stock[]; period: Period }) {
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
