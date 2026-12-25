import type { HistoryPoint } from '../../history';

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
}

// The prices a chart covers while it shows this much of the line.
export function priceRange(line: HistoryPoint[], livePrice: number, seconds: number): PriceRange {
  const start = (line.at(-1)?.time ?? 0) - seconds * 1000;
  const prices = line.filter(({ time }) => time >= start).map(({ price }) => price);
  const low = Math.min(...prices, livePrice);
  const high = Math.max(...prices, livePrice);
  const edge = (high - low) * PRICE_EDGE || low * FLAT_EDGE;
  return { min: low - edge, max: high + edge };
}

// The libraries' own labels crowd together after a zoom and can't fade, so the apps draw these.
export function priceLabels({ min, max }: PriceRange, livePrice: number): PriceLabel[] {
  const size = max - min;
  const step = roundUp(size / MOST_STEPS);
  const first = Math.floor(max / step);
  const last = Math.ceil(min / step);
  return Array.from({ length: first - last + 1 }, (_, index) => {
    const price = (first - index) * step;
    return { price, position: (max - price) / size };
  }).filter(
    ({ price, position }) =>
      Math.abs(price - livePrice) / size > CLOSE && position > EDGE && position < 1 - EDGE,
  );
}

function roundUp(step: number) {
  const size = 10 ** Math.floor(Math.log10(step));
  return size * [1, 2, 2.5, 5, 10].find((round) => round * size >= step)!;
}
