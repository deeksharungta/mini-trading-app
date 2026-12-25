import { describe, expect, test } from 'vitest';
import type { HistoryPoint } from '../../../history';
import { boxSide, candleIndexAt, candleShapes, foldLine } from './candle-shapes';
import { candleLevel, candleRange, periodCandles, withLivePrice } from './candles';

const MINUTE = 60_000;
const START = 1000 * MINUTE;
const POINTS = 80;

// Each price is one higher than the last, with a wick of two on both sides.
const pointAt = (index: number, time = START + index * MINUTE): HistoryPoint => ({
  time,
  price: 101 + index,
  open: 100 + index,
  high: 103 + index,
  low: 98 + index,
});
const points = Array.from({ length: POINTS }, (_, index) => pointAt(index));
const lineOf = (history: HistoryPoint[]) => ({
  line: history.map(({ time, price }) => ({ time, realTime: time, price })),
  seconds: (history.at(-1)!.time - history[0]!.time) / 1000,
});
const candlesOf = (history: HistoryPoint[]) => periodCandles(history, lineOf(history), 40);
const set = candlesOf(points);

describe('periodCandles', () => {
  test('joins points into 40 candles that keep every high and low', () => {
    expect(set.candles).toHaveLength(POINTS / 2);
    expect(set.size).toBe(2 * MINUTE);
    expect(set.candles[0]).toMatchObject({ open: 100, high: 104, low: 98, close: 102 });
    expect(set.candles.at(-1)).toMatchObject({ open: 178, high: 182, low: 176, close: 180 });
  });

  test('a new price only changes the newest candle', () => {
    const newest = pointAt(POINTS, points.at(-1)!.time + MINUTE / 2);
    const { candles } = candlesOf([...points.slice(1), newest]);
    expect(candles.slice(1, -1)).toEqual(set.candles.slice(1, -1));
  });

  test('has no candles without prices', () => {
    expect(periodCandles([], { line: [], seconds: 0 }, 40).candles).toEqual([]);
  });
});

test('the live price ends the newest candle, and stretches it when it goes past', () => {
  expect(withLivePrice(set, 200).candles.at(-1)).toMatchObject({ high: 200, low: 176, close: 200 });
  expect(withLivePrice(set, 150).candles.at(-1)).toMatchObject({ high: 182, low: 150, close: 150 });
  expect(set.candles.at(-1)!.close).toBe(180);
});

describe('candleShapes', () => {
  const range = candleRange(set);

  test('every candle fits inside the chart, in order', () => {
    const shapes = candleShapes(set, range);
    for (const { x, width, high, low } of shapes) {
      expect(x - width / 2).toBeGreaterThanOrEqual(0);
      expect(x + width / 2).toBeLessThanOrEqual(1);
      expect(high).toBeGreaterThan(0);
      expect(low).toBeLessThan(1);
    }
    expect(shapes.map(({ x }) => x)).toEqual(shapes.map(({ x }) => x).sort((a, b) => a - b));
  });

  test('folds into its last price as it turns into the line', () => {
    const [folded] = candleShapes(set, range, 0);
    const [whole] = candleShapes(set, range);
    expect([folded!.open, folded!.high, folded!.low]).toEqual(Array(3).fill(whole!.close));
    expect(whole!.high).toBeLessThan(whole!.close);
  });
});

test('finds the candle under each place', () => {
  candleShapes(set, candleRange(set)).forEach(({ x }, index) => {
    expect(candleIndexAt(set, x)).toBe(index);
  });
  expect(candleIndexAt(set, -1)).toBe(0);
});

test("the line folds through the candles' last prices", () => {
  const { line, seconds } = lineOf(points);
  const folded = foldLine(line, seconds, set);
  expect(folded).toHaveLength(line.length);
  expect(folded[40]).toMatchObject({ time: line[40]!.time, from: 141 });
  expect(folded.at(-1)!.to).toBe(180);
});

test('the price box sits beside the candle, on the side with room', () => {
  candleShapes(set, candleRange(set)).forEach(({ x, width }, index) => {
    const { isOnRight, reach } = boxSide(set, index);
    expect(isOnRight).toBe(x < 0.5);
    if (isOnRight) expect(reach).toBeGreaterThan(x + width / 2);
    else expect(1 - reach).toBeLessThan(x - width / 2);
  });
});

test('the price box is level with its candle', () => {
  const levels = set.candles.map((candle) => candleLevel(set, candle));
  expect(levels[0]).toBeGreaterThan(0.8);
  expect(levels.at(-1)).toBeLessThan(0.2);
});
