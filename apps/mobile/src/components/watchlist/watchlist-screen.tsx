import type { Period, Stock } from '@mini-trading/shared';
import {
  changeOver,
  COLORS,
  useListHistory,
  usePeriod,
  useQuote,
  useRisingSummary,
  useWatchedStocks,
} from '@mini-trading/shared/client';
import { useIsFocused } from '@react-navigation/native';
import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { PeriodTabs } from '@/components/shared/period-tabs';
import { RowLayout } from '@/components/shared/row-layout';
import { Sparkline } from '@/components/shared/sparkline';
import { StockList } from '@/components/shared/stock-list';
import { Message } from '@/components/ui/message';
import { TapTheStar } from '@/components/ui/pictures/tap-the-star';
import { Text } from '@/components/ui/text';
import { useAppNavigation } from '@/hooks/use-app-navigation';
import { stockLabel } from '@/hooks/use-stock-summary';
import { space, WIDE_SPARKLINE } from '@/theme';

export function WatchlistScreen() {
  const navigation = useAppNavigation();
  const { period } = usePeriod();
  const stocks = useWatchedStocks();
  return (
    <StockList
      stocks={stocks}
      renderRow={(stock) => <WatchlistRow stock={stock} period={period} />}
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

interface WatchlistRowProps {
  stock: Stock;
  period: Period;
}

const WatchlistRow = memo(function WatchlistRow({ stock, period }: WatchlistRowProps) {
  const quote = useQuote(stock, !useIsFocused());
  const { points, isPending } = useListHistory(stock.symbol, period);
  const change = changeOver(period, quote, points);
  return (
    <RowLayout
      stock={stock}
      price={quote.price}
      change={change}
      label={stockLabel(stock, quote.price, period, change)}
      isLoading={isPending}
      chart={<Sparkline quote={quote} change={change} period={period} {...WIDE_SPARKLINE} />}
    />
  );
});

const styles = StyleSheet.create({
  top: { gap: space(3), paddingBottom: space(2) },
});
