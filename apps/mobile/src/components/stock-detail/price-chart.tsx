import { Figtree_500Medium } from '@expo-google-fonts/figtree/500Medium';
import {
  chartSummary,
  COLORS,
  formatNumber,
  mixPrice,
  priceLabels,
  priceRange,
  timeLabels,
  type PriceChartProps,
} from '@mini-trading/shared/client';
import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { LiveChart } from 'react-native-livechart';
import { useDerivedValue, useReducedMotion, withTiming } from 'react-native-reanimated';
import { useZoom } from '@/hooks/use-zoom';
import { tapLightly } from '@/lib/haptics';
import { FONT_SIZES, space } from '@/theme';
import { ChartBubble } from './chart-bubble';
import { ChartLabels } from './chart-labels';

// The library's own line is as thick as the website's, which is too heavy on a chart this small.
const LINE = { width: 1.5 };
const FONT = { typeface: Figtree_500Medium, fontSize: FONT_SIZES.tab };
const INSETS = { left: 0, bottom: space(7) };
const BADGE = {
  background: COLORS.brand,
  borderColor: COLORS.brand,
  textColor: COLORS.card,
  // Without this, the live price disappears during a zoom.
  followViewEdge: true,
};
// Less space around the live price leaves more width for the line.
const METRICS = { badge: { padX: space(1), dotGap: space(1) } };
// A short hold shows the price, even if the finger doesn't move. A swipe still scrolls the page.
const SCRUB = { tooltipPlacement: 'point', panGestureDelay: 120 } as const;
// Without this space at the end, the live dot is hidden.
const END_SPACE = 0.02;

export function PriceChart({ name, quote, chart, change }: PriceChartProps) {
  const { period, labelPeriod, isZooming, line, labelLine, labelSeconds, zoomLine } = chart;
  const { viewport, snapKey, progress } = useZoom(chart, quote.price, END_SPACE);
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
    points.map((point) => ({ time: point.time, value: mixPrice(point, progress.get()) })),
  );
  const data = useDerivedValue(() => [
    ...drawn.get(),
    { time: Date.now() / 1000, value: price.get() },
  ]);
  return (
    <LiveChart
      accessibilityLabel={chartSummary(name, period, change, quote.price)}
      accessibilityRole="image"
      data={data}
      value={price}
      viewport={viewport}
      snapKey={snapKey}
      theme="light"
      accentColor={change.direction === 'down' ? COLORS.loss : COLORS.gain}
      line={LINE}
      style={styles.chart}
      font={FONT}
      insets={INSETS}
      windowBuffer={END_SPACE}
      pulse={!isMotionReduced}
      smoothing={isMotionReduced ? 1 : undefined}
      badge={BADGE}
      metrics={METRICS}
      // ChartLabels draws both, because the library can't fade its own.
      xAxis={false}
      yAxis={false}
      formatValue={formatNumber}
      momentum={false}
      scrub={SCRUB}
      onGestureStart={tapLightly}
      renderOverlay={({ scale }) => (
        <ChartLabels
          scale={scale}
          prices={priceLabels(priceRange(labelLine, quote.price, labelSeconds), quote.price)}
          times={timeLabels({ line: labelLine, seconds: labelSeconds }, labelPeriod)}
          period={labelPeriod}
          endSpace={END_SPACE}
          isZooming={isZooming}
        />
      )}
      renderTooltip={({ time, value }) => (
        <ChartBubble time={time} value={value} line={line} period={period} />
      )}
    />
  );
}

const styles = StyleSheet.create({ chart: { backgroundColor: COLORS.card } });
