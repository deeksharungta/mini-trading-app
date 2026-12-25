import type { HistoryPoint } from '../../history';
import { valuesAt, type PeriodLine } from './chart-time';
import { formatPrice } from './format';
import { positionIn, rangeAround, type PriceRange } from './price-labels';

export interface Candle {
  // Where the candle starts on the chart, like a ChartPoint's time.
  time: number;
  realTime: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface CandleSet {
  candles: Candle[];
  // How long one candle lasts, and how much time the chart shows.
  size: number;
  span: number;
}

export interface PeriodCandles extends CandleSet {
  // The server's own prices, before they are joined into candles.
  bars: Candle[];
  barSize: number;
}

// Groups bars by the clock, so a new price doesn't change the older candles.
export function joinBars(bars: Candle[], size: number): Candle[] {
  const candles: Candle[] = [];
  for (const bar of bars) {
    const time = Math.floor(bar.time / size) * size;
    const candle = candles.at(-1);
    if (candle?.time !== time) {
      candles.push({ ...bar, time });
      continue;
    }
    candle.high = Math.max(candle.high, bar.high);
    candle.low = Math.min(candle.low, bar.low);
    candle.close = bar.close;
  }
  return candles;
}

export function periodCandles(
  points: HistoryPoint[],
  { line, seconds }: PeriodLine,
  mostCandles: number,
) {
  const times = valuesAt(
    points.map(({ time }) => time),
    line.map(({ realTime }) => realTime),
    line.map(({ time }) => time),
  );
  const gaps = times.slice(1).map((time, index) => time - times[index]!);
  // The middle one, because the newest price comes sooner than the others.
  const barSize = gaps.sort((a, b) => a - b)[Math.floor(gaps.length / 2)] || seconds * 1000;
  const bars = points.map(({ time: realTime, open, high, low, price: close }, index) => ({
    time: times[index]!,
    realTime,
    open,
    high,
    low,
    close,
  }));
  const size = barSize * Math.ceil(points.length / mostCandles);
  const candles = joinBars(bars, size);
  const length = candles.length ? candles.at(-1)!.time + size - candles[0]!.time : 0;
  const span = Math.max(seconds * 1000, length);
  return { candles, size, span, bars, barSize } satisfies PeriodCandles;
}

export function withLivePrice(set: CandleSet, price: number): CandleSet {
  'worklet';
  const last = set.candles[set.candles.length - 1];
  if (!last) return set;
  const live = {
    ...last,
    high: Math.max(last.high, price),
    low: Math.min(last.low, price),
    close: price,
  };
  return { ...set, candles: [...set.candles.slice(0, -1), live] };
}

export const candleRange = ({ candles }: CandleSet): PriceRange =>
  rangeAround(
    Math.min(...candles.map(({ low }) => low)),
    Math.max(...candles.map(({ high }) => high)),
  );

// How far down the chart the middle of a candle is, from 0 to 1.
export const candleLevel = (set: CandleSet, { high, low }: Candle) =>
  positionIn(candleRange(set), (high + low) / 2);

export const candleText = ({ open, high, low, close }: Candle) =>
  Object.entries({ Open: open, High: high, Low: low, Close: close }).map(([label, price]) => ({
    label,
    price: formatPrice(price),
  }));

export const CANDLE_BUBBLE_WIDTH = 148;
const BUBBLE_GAP = 12;

// Beside the candle, so that it never hides the one it describes.
export const bubbleLeft = (x: number) =>
  x < CANDLE_BUBBLE_WIDTH + BUBBLE_GAP ? x + BUBBLE_GAP : x - BUBBLE_GAP - CANDLE_BUBBLE_WIDTH;
