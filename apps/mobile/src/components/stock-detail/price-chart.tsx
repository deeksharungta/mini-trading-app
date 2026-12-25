import { Figtree_500Medium } from '@expo-google-fonts/figtree/500Medium';
import {
  chartPriceLabels,
  chartSummary,
  CHART_COLORS,
  COLORS,
  foldLine,
  formatNumber,
  mixPrice,
  timeLabels,
  type PriceChartProps,
} from '@mini-trading/shared/client';
import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { LiveChart } from 'react-native-livechart';
import { useDerivedValue, useReducedMotion, withTiming } from 'react-native-reanimated';
import { useMorph } from '@/hooks/use-morph';
import { useTouchedCandle } from '@/hooks/use-touched-candle';
import { useZoom } from '@/hooks/use-zoom';
import { tapLightly } from '@/lib/haptics';
import { FONT_SIZES, space } from '@/theme';
import { CandleBubble } from './candle-bubble';
import { Candles } from './candles';
import { ChartBubble } from './chart-bubble';
import { ChartLabels } from './chart-labels';

// The library's own line is as thick as the website's, which is too heavy on a chart this small.
const LINE = { width: 1.5 };
const FONT = { typeface: Figtree_500Medium, fontSize: FONT_SIZES.tab };
// Without a fixed top, the chart changes height when the live dot starts to pulse.
const INSETS = { left: 0, top: space(5.5), bottom: space(7) };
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
  const { period, labelPeriod, isZooming, line, seconds, labelLine, labelSeconds, zoomLine } =
    chart;
  const { candles, isCandles, isMorphing } = chart;
  const morph = useMorph(isCandles);
  const { viewport, progress } = useZoom(chart, quote.price, END_SPACE);
  const { touched, onScrub } = useTouchedCandle(chart, quote.price);
  const isMotionReduced = useReducedMotion();
  const price = useDerivedValue(() => withTiming(quote.price, { duration: 400 }));
  // The chart counts time in seconds.
  const points = useMemo(
    () =>
      (zoomLine ?? foldLine(line, seconds, candles)).map((point) => ({
        ...point,
        time: point.time / 1000,
      })),
    [line, seconds, candles, zoomLine],
  );
  const drawn = useDerivedValue(() =>
    points.map((point) => ({
      time: point.time,
      value: mixPrice(point, isZooming ? progress.get() : morph.get()),
    })),
  );
  const data = useDerivedValue(() => [
    ...drawn.get(),
    { time: Date.now() / 1000, value: price.get() },
  ]);
  const color = CHART_COLORS[change.direction === 'down' ? 'down' : 'up'];

  return (
    <LiveChart
      accessibilityLabel={chartSummary(name, period, change, quote.price)}
      accessibilityRole="image"
      data={data}
      value={price}
      viewport={viewport}
      theme="light"
      accentColor={color}
      line={LINE}
      style={styles.chart}
      font={FONT}
      insets={INSETS}
      windowBuffer={END_SPACE}
      pulse={!isMotionReduced && !isCandles && !isMorphing}
      smoothing={isMotionReduced ? 1 : undefined}
      badge={BADGE}
      metrics={METRICS}
      // ChartLabels draws both, because the library can't fade its own.
      xAxis={false}
      yAxis={false}
      formatValue={formatNumber}
      momentum={false}
      scrub={SCRUB}
      onScrub={onScrub}
      onGestureStart={tapLightly}
      renderOverlay={({ scale }) => (
        <>
          <Candles
            chart={chart}
            scale={scale}
            price={price}
            progress={progress}
            morph={morph}
            color={color}
            endSpace={END_SPACE}
            touched={touched?.index}
          />
          <ChartLabels
            scale={scale}
            prices={chartPriceLabels(chart, quote.price)}
            times={timeLabels({ line: labelLine, seconds: labelSeconds }, labelPeriod)}
            period={labelPeriod}
            endSpace={END_SPACE}
            isZooming={isZooming}
          />
          {touched && (
            <CandleBubble
              // A new box for each candle. Reused, it keeps its old place after changing sides.
              key={touched.index}
              {...touched}
              period={period}
              scale={scale}
              endSpace={END_SPACE}
            />
          )}
        </>
      )}
      renderTooltip={({ time, value }) =>
        isCandles ? null : <ChartBubble time={time} value={value} line={line} period={period} />
      }
    />
  );
}

const styles = StyleSheet.create({ chart: { backgroundColor: COLORS.card } });
