import type { PricePoint } from '../../history';

// The mobile chart library leaves this much room above and below the line, and the website copies it.
const PRICE_EDGE = 0.12;
// A price that never moved has no height of its own, so it gets this share of the price.
const FLAT_EDGE = 0.01;
const MOST_STEPS = 7;
// A label this close to the live price would sit under it.
const CLOSE = 0.08;
// A label this close to the top or bottom would be cut off.
const EDGE = 0.04;

export interface PriceRange {
  min: number;
  max: number;
}

export interface PriceLabel {
  price: number;
  // How far down the chart it sits, from 0 to 1.
  position: number;
  isShown: boolean;
}

// The prices a chart covers while it shows this much of the line.
export function priceRange(line: PricePoint[], livePrice: number, seconds: number): PriceRange {
  const start = (line.at(-1)?.time ?? 0) - seconds * 1000;
  const prices = line.filter(({ time }) => time >= start).map(({ price }) => price);
  return rangeAround(Math.min(...prices, livePrice), Math.max(...prices, livePrice));
}

export function rangeAround(low: number, high: number): PriceRange {
  const edge = (high - low) * PRICE_EDGE || low * FLAT_EDGE;
  return { min: low - edge, max: high + edge };
}

export function positionIn({ min, max }: PriceRange, price: number) {
  'worklet';
  return (max - price) / (max - min);
}

// The libraries' own labels crowd together after a zoom and can't fade, so the apps draw these.
export function priceLabels(range: PriceRange, livePrice: number): PriceLabel[] {
  // Closer together than this, two labels would show the same price.
  const smallest = range.max < 1 ? 0.0001 : 0.01;
  const step = Math.max(roundUp((range.max - range.min) / MOST_STEPS), smallest);
  const first = Math.floor(range.max / step);
  const last = Math.ceil(range.min / step);
  const livePosition = positionIn(range, livePrice);
  return Array.from({ length: first - last + 1 }, (_, index) => {
    const price = (first - index) * step;
    const position = positionIn(range, price);
    const isClear = Math.abs(position - livePosition) > CLOSE;
    return { price, position, isShown: isClear && position > EDGE && position < 1 - EDGE };
  });
}

function roundUp(step: number) {
  const size = 10 ** Math.floor(Math.log10(step));
  return size * [1, 2, 2.5, 5, 10].find((round) => round * size >= step)!;
}
