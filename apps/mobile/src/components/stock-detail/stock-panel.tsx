import type { Stock } from '@mini-trading/shared';
import {
  COLORS,
  formatAmount,
  formatPercent,
  formatPrice,
  PERIOD_INFO,
  useChart,
  useQuote,
} from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { PriceStatus } from '@/components/layout/price-status';
import { LivePrice } from '@/components/shared/live-price';
import { PercentChange } from '@/components/shared/percent-change';
import { Skeleton } from '@/components/shared/skeleton';
import { StockLogo } from '@/components/shared/stock-logo';
import { Text } from '@/components/shared/text';
import { CARD, CHART_HEIGHT, space } from '@/theme';
import { ChartArea } from './chart-area';
import { PeriodSwitcher } from './period-switcher';

export function StockPanel({ stock }: { stock: Stock }) {
  const quote = useQuote(stock);
  const chart = useChart(quote);
  const { period, change } = chart;
  const price = formatPrice(quote.price);
  const label =
    change &&
    `${price}, ${change.direction} ${formatPercent(change.percent)} ${PERIOD_INFO[period].label}`;

  return (
    <View style={styles.panel}>
      <View style={styles.top}>
        <View style={styles.row}>
          <View accessible accessibilityLabel={label ?? price} style={styles.price}>
            <LivePrice price={quote.price} size="price" />
            <View style={styles.change}>
              {!chart.points && !chart.hasFailed && (
                <Skeleton width={space(36)} height={space(4)} />
              )}
              {change && (
                <>
                  <Text font="semibold">{formatAmount(change.amount)}</Text>
                  <PercentChange change={change} size="body" />
                  <Text color={COLORS.muted}>{PERIOD_INFO[period].label}</Text>
                </>
              )}
            </View>
          </View>
          <StockLogo symbol={stock.symbol} size={space(12)} />
        </View>
        <PriceStatus />
      </View>
      <View style={styles.chart}>
        <ChartArea name={stock.name} quote={quote} chart={chart} />
      </View>
      <PeriodSwitcher />
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { ...CARD, flexGrow: 1, gap: space(3), paddingTop: space(4), paddingBottom: space(3) },
  top: { gap: space(1), paddingHorizontal: space(4) },
  row: { flexDirection: 'row', gap: space(3) },
  price: { flex: 1, gap: space(1) },
  change: {
    minHeight: space(5),
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: space(2),
  },
  chart: { flexGrow: 1, minHeight: CHART_HEIGHT },
});
