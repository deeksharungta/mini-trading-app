import type { HistoryPoint, Period } from '../../history';
import { windowSeconds } from './chart';

// Both chart libraries leave this much room above and below the line.
const EDGE = 0.12;
const MOST_STEPS = 7;
// A label this close to the live price would sit under it.
const CLOSE = 0.08;

export interface PriceLabel {
  price: number;
  position: number;
}

// The libraries' own labels crowd together after a zoom and can't fade, so the apps draw these.
// The position is how far down the chart a label sits, from 0 to 1.
export function priceLabels(
  line: HistoryPoint[],
  livePrice: number,
  period: Period,
  cutOff: number,
): PriceLabel[] {
  const shownTime = windowSeconds(period, cutOff) * (1 - cutOff) * 1000;
  const start = (line.at(-1)?.time ?? 0) - shownTime;
  const prices = line.filter(({ time }) => time >= start).map(({ price }) => price);
  const low = Math.min(...prices, livePrice);
  const high = Math.max(...prices, livePrice);
  if (low === high) return [];

  const range = (high - low) * (1 + 2 * EDGE);
  const top = high + (high - low) * EDGE;
  const step = roundUp(range / MOST_STEPS);
  const first = Math.floor(top / step);
  const last = Math.ceil((top - range) / step);
  return Array.from({ length: first - last + 1 }, (_, index) => {
    const price = (first - index) * step;
    return { price, position: (top - price) / range };
  }).filter(({ price }) => Math.abs(price - livePrice) / range > CLOSE);
}

function roundUp(step: number) {
  const size = 10 ** Math.floor(Math.log10(step));
  return size * [1, 2, 2.5, 5, 10].find((round) => round * size >= step)!;
}
