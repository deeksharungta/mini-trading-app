import type { ZoomPoint } from './chart';
import { rangeOver, type PriceRange } from './price-labels';

const STEPS = 45;
// How many steps before and after are looked at, so the height glides and makes room for peaks early.
const REACH = 4;

export const mixPrice = ({ from, to }: ZoomPoint, progress: number) =>
  from + (to - from) * progress;

export const mixRanges = (from: PriceRange, to: PriceRange, progress: number): PriceRange => ({
  min: from.min + (to.min - from.min) * progress,
  max: from.max + (to.max - from.max) * progress,
});

// Moves evenly through years, months and days, because 5Y is 1,825 times longer than 1D.
export const secondsAt = (from: number, to: number, progress: number) =>
  from * (to / from) ** progress;

// The prices to show at each step of a zoom, so the line always fits and never looks flat.
export function zoomRanges(
  line: ZoomPoint[],
  livePrice: number,
  fromSeconds: number,
  toSeconds: number,
): PriceRange[] {
  const ranges = Array.from({ length: STEPS + 1 }, (_, step) => {
    const progress = step / STEPS;
    const points = line.map((point) => ({ time: point.time, price: mixPrice(point, progress) }));
    return rangeOver(points, livePrice, secondsAt(fromSeconds, toSeconds, progress));
  });
  const widest = combineNear(ranges, (near) => ({
    min: Math.min(...near.map(({ min }) => min)),
    max: Math.max(...near.map(({ max }) => max)),
  }));
  return combineNear(widest, (near) => ({
    min: average(near.map(({ min }) => min)),
    max: average(near.map(({ max }) => max)),
  }));
}

export function rangeAt(ranges: PriceRange[], progress: number) {
  const step = Math.min(Math.floor(progress * STEPS), STEPS - 1);
  return mixRanges(ranges[step]!, ranges[step + 1]!, progress * STEPS - step);
}

function combineNear(ranges: PriceRange[], combine: (near: PriceRange[]) => PriceRange) {
  return ranges.map((_, step) => {
    // The first and last ranges stay as they are, so a zoom starts and stops without a jump.
    const reach = Math.min(REACH, step, ranges.length - 1 - step);
    return combine(ranges.slice(step - reach, step + reach + 1));
  });
}

const average = (prices: number[]) => prices.reduce((a, b) => a + b, 0) / prices.length;
