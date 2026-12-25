import {
  candleShapes,
  COLOR_CHANGES,
  COLORS,
  morphFades,
  type PriceChartProps,
  zoomShapes,
} from '@mini-trading/shared/client';
import { Canvas, DashPathEffect, Group, Line, Rect, rect, vec } from '@shopify/react-native-skia';
import { StyleSheet } from 'react-native';
import type { ChartOverlayContext } from 'react-native-livechart';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import { CandlePath } from './candle-path';

interface CandlesProps extends Pick<PriceChartProps, 'chart'> {
  scale: ChartOverlayContext['scale'];
  price: SharedValue<number>;
  progress: SharedValue<number>;
  morph: SharedValue<number>;
  color: string;
  endSpace: number;
  // Which candle the finger is on.
  touched?: number;
}

// The library can only fade between a line and candles, so these are drawn on top of its line.
export function Candles({
  chart,
  scale,
  price,
  progress,
  morph,
  color,
  endSpace,
  touched,
}: CandlesProps) {
  const { candles, candleZoom, isZooming } = chart;
  const zoomed = useDerivedValue(() =>
    zoomShapes(candleZoom, price.get(), scale.get(), isZooming ? progress.get() : 1, morph.get()),
  );
  const opacity = useDerivedValue(() => morphFades(morph.get()).candles);

  const plot = useDerivedValue(() => {
    const { left, right, top, bottom } = scale.get().plot;
    return rect(left, top, right - left, bottom - top);
  });
  // The library can't fade its line, so a sheet in the page's colour covers it bit by bit.
  const cover = useDerivedValue(() => 1 - morphFades(morph.get()).line);
  const priceLine = useDerivedValue(() => {
    const { min, max } = scale.get();
    const { x, y, width, height } = plot.get();
    const place = y + ((max - price.get()) / (max - min)) * height;
    return { start: vec(x, place), end: vec(x + width, place) };
  });
  const lineStart = useDerivedValue(() => priceLine.get().start);
  const lineEnd = useDerivedValue(() => priceLine.get().end);

  const focus = useDerivedValue(() => {
    const { x, y, width, height } = plot.get();
    const half = (candles.size / candles.span / 2) * width * (1 - endSpace);
    if (touched === undefined) return { before: rect(x, y, 0, 0), after: rect(x, y, 0, 0) };
    const shape = candleShapes(candles, scale.get())[touched]!;
    const middle = x + shape.x * width * (1 - endSpace);
    return {
      before: rect(x, y, middle - half - x, height),
      after: rect(middle + half, y, x + width - middle - half, height),
    };
  });
  const before = useDerivedValue(() => focus.get().before);
  const after = useDerivedValue(() => focus.get().after);

  const shared = { zoomed, morph, plot, color, endSpace };

  return (
    <Canvas style={styles.canvas}>
      <Rect rect={plot} color={COLORS.card} opacity={cover} />
      <Group opacity={opacity} clip={plot}>
        <Group opacity={0.4}>
          <Line p1={lineStart} p2={lineEnd} color={color} strokeWidth={1}>
            <DashPathEffect intervals={[4, 4]} />
          </Line>
        </Group>
        {COLOR_CHANGES.map((change) => (
          <CandlePath key={`${change.isUp}${change.endsUp}`} {...shared} {...change} />
        ))}
        <Rect rect={before} color={COLORS.card} opacity={0.65} />
        <Rect rect={after} color={COLORS.card} opacity={0.65} />
      </Group>
    </Canvas>
  );
}

const styles = StyleSheet.create({
  canvas: { ...StyleSheet.absoluteFill, pointerEvents: 'none' },
});
