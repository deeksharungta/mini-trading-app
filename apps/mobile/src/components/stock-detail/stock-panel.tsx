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
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import { PriceStatus } from '@/components/layout/price-status';
import { PeriodTabs } from '@/components/shared/period-tabs';
import { LivePrice } from '@/components/shared/live-price';
import { PercentChange } from '@/components/shared/percent-change';
import { Skeleton } from '@/components/shared/skeleton';
import { Text } from '@/components/shared/text';
import { SCREEN_MARGIN, space } from '@/theme';
import { ChartArea } from './chart-area';
import { ChartTypeButton } from './chart-type-button';
import { StockName } from './stock-name';

// How much of the phone's height the chart gets.
const CHART_SHARE = 0.38;
// The website's chart is twice as wide. With as many points, the line here looks thick and busy.
const DETAIL = { mostPoints: 120, mostCandles: 40 };

interface StockPanelProps {
  stock: Stock;
  // How far down the page the price ends, which depends on the phone's text size.
  priceEnd: SharedValue<number>;
}

export function StockPanel({ stock, priceEnd }: StockPanelProps) {
  const { height } = useWindowDimensions();
  const quote = useQuote(stock);
  const chart = useChart(quote, DETAIL);
  const { period, change } = chart;
  const price = formatPrice(quote.price);
  const label =
    change &&
    `${price}, ${change.direction} ${formatPercent(change.percent)} ${PERIOD_INFO[period].label}`;

  return (
    <View style={styles.panel}>
      <View style={styles.top}>
        <StockName stock={stock} />
        <View
          accessible
          accessibilityLabel={label ?? price}
          onLayout={({ nativeEvent: { layout } }) => priceEnd.set(layout.y + layout.height)}
          style={styles.price}
        >
          <LivePrice price={quote.price} size="price" />
        </View>
        <View style={styles.line}>
          {/* Hidden because the price's label already says it. */}
          <View aria-hidden style={styles.change}>
            {!chart.points && !chart.hasFailed && <Skeleton width={space(36)} height={space(4)} />}
            {change && (
              <>
                <Text font="semibold">{formatAmount(change.amount, quote.price)}</Text>
                <PercentChange change={change} size="body" />
                <Text color={COLORS.muted}>{PERIOD_INFO[period].label}</Text>
              </>
            )}
          </View>
          <PriceStatus />
        </View>
      </View>
      <View style={{ height: height * CHART_SHARE }}>
        <ChartArea name={stock.name} quote={quote} chart={chart} />
      </View>
      <View style={styles.periods}>
        <View style={styles.tabs}>
          <PeriodTabs />
        </View>
        <View style={styles.type}>
          <ChartTypeButton />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { gap: space(4) },
  top: { gap: space(1.5), paddingHorizontal: SCREEN_MARGIN },
  price: { marginTop: space(3) },
  periods: { flexDirection: 'row', paddingHorizontal: SCREEN_MARGIN },
  tabs: { flex: 5 },
  type: { flex: 1 },
  line: {
    minHeight: space(5),
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: space(3),
    rowGap: space(1),
  },
  change: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: space(2) },
});
