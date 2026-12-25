import type { CandleSet } from './candles';
import type { ZoomPoint } from './chart';
import { valuesAt, type ChartPoint } from './chart-time';
import type { PriceRange } from './price-labels';

// The rest of a candle's place is the gap to the next one.
const BODY_SHARE = 0.7;

// Every place below goes from 0 to 1, across the chart or down it.
export interface CandleShape {
  x: number;
  width: number;
  open: number;
  close: number;
  high: number;
  low: number;
  isUp: boolean;
}

// The stretch of time a chart shows: how long it is, and when it ends.
export interface TimeWindow {
  end: number;
  span: number;
}

export function windowOf({ candles, size, span }: CandleSet): TimeWindow {
  'worklet';
  return { end: candles[candles.length - 1]!.time + size, span };
}

function middleOf({ candles, size }: CandleSet, { end, span }: TimeWindow, index: number) {
  'worklet';
  return 1 - (end - candles[index]!.time - size / 2) / span;
}

// `morph` goes from 0, where each candle has folded into its last price, to 1 for whole candles.
export function candleShapes(
  set: CandleSet,
  { min, max }: PriceRange,
  morph = 1,
  window = windowOf(set),
): CandleShape[] {
  'worklet';
  const placeOf = (price: number) => {
    'worklet';
    return (max - price) / (max - min);
  };
  const width = (set.size / window.span) * BODY_SHARE;
  return set.candles.map(({ open, high, low, close }, index) => {
    const end = placeOf(close);
    const unfold = (price: number) => {
      'worklet';
      return end + (placeOf(price) - end) * morph;
    };
    return {
      x: middleOf(set, window, index),
      width,
      open: unfold(open),
      close: end,
      high: unfold(high),
      low: unfold(low),
      isUp: close >= open,
    };
  });
}

export function candleIndexAt(set: CandleSet, x: number) {
  const time = set.candles.at(-1)!.time + set.size - (1 - x) * set.span;
  return Math.max(
    set.candles.findLastIndex((candle) => candle.time <= time),
    0,
  );
}

// The price box goes beside its candle, on the side with more room, so that it never hides it.
// `reach` is how far the candle comes from the chart's other side, from 0 to 1.
export function boxSide(set: CandleSet, index: number) {
  const middle = middleOf(set, windowOf(set), index);
  const isOnRight = middle < 0.5;
  return { isOnRight, reach: (isOnRight ? middle : 1 - middle) + set.size / set.span / 2 };
}

// Turns the line into the one through each candle's last price, which is where the candles fold.
export function foldLine(line: ChartPoint[], seconds: number, set: CandleSet): ZoomPoint[] {
  const end = line.at(-1)?.time ?? 0;
  const window = set.candles.length ? windowOf(set) : { end, span: 1 };
  const folded = valuesAt(
    line.map(({ time }) => 1 - (end - time) / 1000 / seconds),
    set.candles.map((_, index) => middleOf(set, window, index)),
    set.candles.map(({ close }) => close),
  );
  return line.map(({ time, price }, index) => ({ time, from: price, to: folded[index]! }));
}

// The line has gone before the candles are whole.
export function morphFades(morph: number) {
  'worklet';
  return { line: Math.min((1 - morph) / 0.6, 1), candles: Math.min(morph / 0.3, 1) };
}
