import { describe, expect, test } from 'vitest';
import { candleShapes, type CandleShape } from './candle-shapes';
import { zoomShapes, zoomSteps, type CandleZoom } from './candle-zoom';
import { candleRange, periodCandles } from './candles';

const NOW = 10_000_000_000;
const BARS = 320;

// Prices that rise steadily, so a price also says which time it is from.
function periodOf(minutes: number) {
  const step = (minutes * 60_000) / BARS;
  const points = Array.from({ length: BARS }, (_, index) => {
    const time = NOW - (BARS - 1 - index) * step;
    const price = time / 1_000_000;
    return { time, price, open: price, high: price + 1, low: price - 1 };
  });
  const line = points.map(({ time, price }) => ({ time, realTime: time, price }));
  return periodCandles(points, { line, seconds: minutes * 60 }, 40);
}

const [day, week, month] = [periodOf(1440), periodOf(7 * 1440), periodOf(30 * 1440)];
const steps = zoomSteps([day, week, month]);
const out = { steps, from: day, to: month };
const back = { steps, from: month, to: day };
const price = NOW / 1_000_000;
const range = candleRange(month);
const zoomAt = (zoom: CandleZoom, progress: number) => zoomShapes(zoom, price, range, progress, 1);
const seenAt = (zoom: CandleZoom, progress: number) =>
  zoomAt(zoom, progress).shapes.filter(({ x }) => x > 0);
const edgesOf = ({ x, width }: CandleShape) => [x - width / 2, x + width / 2];

describe('zoomShapes', () => {
  test('starts and ends on the candles of each period, in both directions', () => {
    for (const shapes of [seenAt(out, 0), seenAt(back, 1)]) {
      const own = candleShapes(day, range);
      expect(shapes.at(-1)!.x).toBeCloseTo(own.at(-1)!.x, 5);
      expect(shapes.at(-1)!.width).toBeCloseTo(own.at(-1)!.width, 5);
    }
    for (const { shapes, joined } of [zoomAt(out, 1), zoomAt(back, 0)]) {
      const own = candleShapes(month, range);
      expect(joined).toBeCloseTo(1);
      expect(edgesOf(shapes.at(-1)!)[1]).toBeCloseTo(edgesOf(own.at(-1)!)[1]!, 5);
      expect(Math.min(...shapes.map(({ high }) => high))).toBeCloseTo(own.at(-1)!.high);
      expect(shapes.at(-1)!.close).toBeCloseTo(own.at(-1)!.open);
    }
  });

  test('the slices of one candle end up side by side', () => {
    const { shapes } = zoomAt(out, 1);
    const last = steps.at(-1)!.slices.filter(({ whole }) => whole === month.candles.length - 1);
    const slices = shapes.slice(-last.length);
    slices.slice(1).forEach((slice, index) => {
      expect(edgesOf(slice)[0]).toBeCloseTo(edgesOf(slices[index]!)[1]!, 5);
    });
  });

  test('the whole chart has candles of the same size, all the way across', () => {
    const shapes = seenAt(out, 0.2);
    const gaps = shapes.slice(1).map(({ x }, index) => x - shapes[index]!.x);
    expect(shapes[0]!.x).toBeLessThan(0.03);
    expect(Math.max(...gaps) / Math.min(...gaps)).toBeLessThan(2.1);
  });

  test('without a zoom, only shows the period itself', () => {
    const { shapes } = zoomAt({ steps: [], from: day, to: day }, 1);
    expect(shapes).toHaveLength(day.candles.length);
  });
});
