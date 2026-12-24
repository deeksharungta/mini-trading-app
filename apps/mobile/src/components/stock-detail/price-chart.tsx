import { Figtree_500Medium } from '@expo-google-fonts/figtree/500Medium';
import {
  chartSummary,
  COLORS,
  formatNumber,
  formatTime,
  PERIOD_INFO,
  priceLabels,
  priceRange,
  windowSeconds,
  type PriceChartProps,
} from '@mini-trading/shared/client';
import { useCallback, useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { LiveChart } from 'react-native-livechart';
import { useDerivedValue, useReducedMotion, withTiming } from 'react-native-reanimated';
import { useZoom } from '@/hooks/use-zoom';
import { FONT_SIZES, space } from '@/theme';
import { ChartBubble } from './chart-bubble';
import { ChartLabels } from './chart-labels';

const FONT = { typeface: Figtree_500Medium, fontSize: FONT_SIZES.tab };
const INSETS = { left: 0 };
const BADGE = {
  background: COLORS.brand,
  borderColor: COLORS.brand,
  textColor: COLORS.card,
  // Without this, the live price disappears during a zoom.
  followViewEdge: true,
};
// Less space around the live price leaves more width for the line.
const METRICS = { badge: { padX: space(1), dotGap: space(1) } };
const PALETTE = { timeLabel: COLORS.muted };
const SCRUB = { tooltipPlacement: 'point' } as const;
// Without this space at the end, the live dot is hidden.
const END_SPACE = 0.02;

export function PriceChart({ name, quote, chart, change }: PriceChartProps) {
  const { period, labelPeriod, isZooming, line, labelLine, zoomLine } = chart;
  const { axisTime } = PERIOD_INFO[labelPeriod];
  const labels = priceLabels(
    priceRange(labelLine, quote.price, labelPeriod, END_SPACE),
    quote.price,
  );
  const { viewport, progress } = useZoom({
    window: windowSeconds(period, END_SPACE),
    oldWindow: windowSeconds(labelPeriod, END_SPACE),
    range: priceRange(line, quote.price, period, END_SPACE),
    endSpace: END_SPACE,
    isZooming,
  });
  const isMotionReduced = useReducedMotion();
  const price = useDerivedValue(() => withTiming(quote.price, { duration: 400 }));
  // The chart counts time in seconds.
  const points = useMemo(
    () =>
      zoomLine?.map(({ time, from, to }) => ({ time: time / 1000, from, to })) ??
      line.map(({ time, price: value }) => ({ time: time / 1000, from: value, to: value })),
    [line, zoomLine],
  );
  const drawn = useDerivedValue(() =>
    points.map(({ time, from, to }) => ({ time, value: from + (to - from) * progress.get() })),
  );
  const data = useDerivedValue(() => [
    ...drawn.get(),
    { time: Date.now() / 1000, value: price.get() },
  ]);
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
      yAxis={false}
      formatValue={formatNumber}
      momentum={false}
      formatTime={formatAxisTime}
      scrub={SCRUB}
      renderOverlay={({ scale }) => (
        <ChartLabels scale={scale} labels={labels} isZooming={isZooming} />
      )}
      renderTooltip={({ time, value }) => <ChartBubble time={time} value={value} period={period} />}
    />
  );
}

const styles = StyleSheet.create({ chart: { backgroundColor: COLORS.card } });
