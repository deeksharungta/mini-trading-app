import type { ZoomPoint } from './chart';
import { priceRange, type PriceRange } from './price-labels';

const STEPS = 45;
// How many steps before and after are looked at, so the height glides and makes room for peaks early.
const REACH = 3;

// The mobile chart calls these on the UI thread, which needs the 'worklet' lines.
export function mixPrice({ from, to }: ZoomPoint, progress: number) {
  'worklet';
  return from + (to - from) * progress;
}

function mixRanges(from: PriceRange, to: PriceRange, progress: number): PriceRange {
  'worklet';
  return {
    min: from.min + (to.min - from.min) * progress,
    max: from.max + (to.max - from.max) * progress,
  };
}

// Moves evenly through years, months and days, because 5Y is over a thousand times longer than 1D.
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
    return priceRange(points, livePrice, secondsAt(fromSeconds, toSeconds, progress));
  });
  // The live price goes straight from its old place to its new one, and the rest fits around it.
  const placeIn = ({ min, max }: PriceRange) => (livePrice - min) / (max - min);
  const from = placeIn(ranges[0]!);
  const to = placeIn(ranges.at(-1)!);
  const places = ranges.map((_, step) => from + ((to - from) * step) / STEPS);
  const sizes = ranges.map(({ min, max }, step) =>
    Math.max((livePrice - min) / places[step]!, (max - livePrice) / (1 - places[step]!)),
  );
  const widest = combineNear(sizes, (near) => Math.max(...near));
  // Logarithms, so growing from $2 to $4 looks as fast as growing from $20 to $40.
  const steady = withoutDips(widest.map(Math.log));
  return combineNear(steady, average).map((logarithm, step) => {
    const size = Math.exp(logarithm);
    return {
      min: livePrice - places[step]! * size,
      max: livePrice + (1 - places[step]!) * size,
    };
  });
}

export function rangeAt(ranges: PriceRange[], progress: number) {
  'worklet';
  const step = Math.min(Math.floor(progress * STEPS), STEPS - 1);
  return mixRanges(ranges[step]!, ranges[step + 1]!, progress * STEPS - step);
}

// Like a string pulled tight over the sizes: it touches the highest ones and goes straight between.
function withoutDips(sizes: number[]) {
  return sizes.map((size, step) => {
    const before = sizes.slice(0, step);
    const after = sizes.slice(step + 1);
    const heights = before.flatMap((from, start) =>
      after.map((to, index) => {
        const share = (step - start) / (step + 1 + index - start);
        return from + (to - from) * share;
      }),
    );
    return Math.max(size, ...heights);
  });
}

function combineNear(sizes: number[], combine: (near: number[]) => number) {
  return sizes.map((_, step) => {
    // The first and last sizes stay as they are, so a zoom starts and stops without a jump.
    const reach = Math.min(REACH, step, sizes.length - 1 - step);
    return combine(sizes.slice(step - reach, step + reach + 1));
  });
}

const average = (sizes: number[]) => sizes.reduce((a, b) => a + b, 0) / sizes.length;
