import { expect, test } from 'vitest';
import { priceRange } from './price-labels';
import { mixPrice, rangeAt, secondsAt, zoomRanges } from './zoom-ranges';

const HOUR = 3600;
const LIVE = 100;
// Falls from 1,000 to 100, with a sharp peak 100 hours ago that comes into view all at once.
const line = Array.from({ length: 2000 }, (_, index) => {
  const hoursAgo = 1999 - index;
  const price = 100 + hoursAgo * 0.45 + (hoursAgo === 100 ? 60 : 0);
  return { time: index * HOUR * 1000, from: price, to: price + Math.sin(index) };
});
const lineAt = (progress: number) =>
  line.map((point) => ({ time: point.time, price: mixPrice(point, progress) }));

test.each([
  ['in', 2000 * HOUR, 10 * HOUR],
  ['out', 10 * HOUR, 2000 * HOUR],
])('zooming %s, the line always fits and never goes flat', (_, from, to) => {
  const ranges = zoomRanges(line, LIVE, from, to);

  for (let progress = 0; progress <= 1; progress += 0.01) {
    const start = line.at(-1)!.time - secondsAt(from, to, progress) * 1000;
    const shown = lineAt(progress).filter(({ time }) => time >= start);
    const prices = [...shown.map(({ price }) => price), LIVE];
    const [low, high] = [Math.min(...prices), Math.max(...prices)];
    const { min, max } = rangeAt(ranges, progress);
    expect(low).toBeGreaterThanOrEqual(min);
    expect(high).toBeLessThanOrEqual(max);
    expect((high - low) / (max - min)).toBeGreaterThan(0.25);
  }
});

test('a zoom starts and ends on exactly the prices each period shows', () => {
  const ranges = zoomRanges(line, LIVE, 500 * HOUR, 10 * HOUR);
  const [first, last] = [
    priceRange(lineAt(0), LIVE, 500 * HOUR),
    priceRange(lineAt(1), LIVE, 10 * HOUR),
  ];
  expect(ranges[0]!.min).toBeCloseTo(first.min);
  expect(ranges[0]!.max).toBeCloseTo(first.max);
  expect(ranges.at(-1)!.min).toBeCloseTo(last.min);
  expect(ranges.at(-1)!.max).toBeCloseTo(last.max);
});

test('the live price goes straight to its new place, whatever comes into view', () => {
  // Starts at the top, ends in the middle, and passes a deep dip on the way.
  const dip = line.map((point, index) => {
    const hoursAgo = 1999 - index;
    const price = hoursAgo > 1000 ? 150 : hoursAgo > 100 ? 40 : 100 - hoursAgo / 10;
    return { ...point, from: price, to: price };
  });
  const places = zoomRanges(dip, LIVE, 10 * HOUR, 2000 * HOUR).map(
    ({ min, max }) => (LIVE - min) / (max - min),
  );
  const step = (places.at(-1)! - places[0]!) / (places.length - 1);
  places.forEach((place, index) => expect(place).toBeCloseTo(places[0]! + step * index));
});

test('the height never stalls and speeds up again during a zoom', () => {
  // Two peaks with a calm stretch between them, which used to make the zoom stop and start.
  const peaks = line.map((point, index) => {
    const hoursAgo = 1999 - index;
    const price = LIVE + (hoursAgo > 800 ? 300 : hoursAgo > 30 ? 40 : 2);
    return { ...point, from: price, to: price };
  });
  const sizes = zoomRanges(peaks, LIVE, 10 * HOUR, 2000 * HOUR).map(({ min, max }) => max - min);
  const growth = sizes.slice(1).map((size, step) => Math.log(size / sizes[step]!));

  // The first and last steps ease in and out.
  growth.slice(5, -4).forEach((now, step) => {
    expect(now).toBeLessThanOrEqual(growth[step + 4]! + 0.001);
  });
});
