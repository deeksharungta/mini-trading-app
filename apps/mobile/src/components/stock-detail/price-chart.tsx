import { Figtree_500Medium } from '@expo-google-fonts/figtree/500Medium';
import type { HistoryPoint, Period, Quote } from '@mini-trading/shared';
import {
  chartSummary,
  COLORS,
  formatNumber,
  formatTime,
  PERIOD_INFO,
  windowSeconds,
  type Change,
} from '@mini-trading/shared/client';
import { useCallback, useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { LiveChart } from 'react-native-livechart';
import { useDerivedValue, useReducedMotion, withTiming } from 'react-native-reanimated';
import { useZoom } from '@/hooks/use-zoom';
import { FONT_SIZES, space } from '@/theme';
import { ChartBubble } from './chart-bubble';

const FONT = { typeface: Figtree_500Medium, fontSize: FONT_SIZES.tab };
const INSETS = { left: 0 };
const BADGE = { background: COLORS.brand, borderColor: COLORS.brand, textColor: COLORS.card };
// Less space around the live price leaves more width for the line.
const METRICS = { badge: { padX: space(1), dotGap: space(1) } };
const PALETTE = { timeLabel: COLORS.muted, gridLabel: COLORS.muted };
const PRICE_LABELS = { minGap: space(16) };
const NO_GRID_LINES = { opacity: 0 };
const SCRUB = { tooltipPlacement: 'point' } as const;
// Without this space at the end, the live dot is hidden.
const END_SPACE = 0.02;

interface PriceChartProps {
  name: string;
  quote: Quote;
  period: Period;
  line: HistoryPoint[];
  change: Change;
}

export function PriceChart({ name, quote, period, line, change }: PriceChartProps) {
  const { axisTime } = PERIOD_INFO[period];
  const viewport = useZoom(windowSeconds(period, END_SPACE));
  const isMotionReduced = useReducedMotion();
  const price = useDerivedValue(() => withTiming(quote.price, { duration: 400 }));
  // The chart counts time in seconds.
  const points = useMemo(
    () => line.map(({ time, price: value }) => ({ time: time / 1000, value })),
    [line],
  );
  const data = useDerivedValue(() => [...points, { time: Date.now() / 1000, value: price.get() }]);
  const formatAxisTime = useCallback(
    (seconds: number) => {
      'worklet';
      return formatTime(seconds * 1000, axisTime);
    },
    [axisTime],
  );
  return (
    <LiveChart
      accessibilityLabel={chartSummary(name, period, change, quote.price)}
      accessibilityRole="image"
      data={data}
      value={price}
      viewport={viewport}
      theme="light"
      accentColor={change.direction === 'down' ? COLORS.loss : COLORS.gain}
      palette={PALETTE}
      style={styles.chart}
      font={FONT}
      insets={INSETS}
      windowBuffer={END_SPACE}
      pulse={!isMotionReduced}
      smoothing={isMotionReduced ? 1 : undefined}
      badge={BADGE}
      metrics={METRICS}
      yAxis={PRICE_LABELS}
      gridStyle={NO_GRID_LINES}
      formatValue={formatNumber}
      momentum={false}
      formatTime={formatAxisTime}
      scrub={SCRUB}
      renderTooltip={({ time, value }) => <ChartBubble time={time} value={value} period={period} />}
    />
  );
}

const styles = StyleSheet.create({ chart: { backgroundColor: COLORS.card } });
