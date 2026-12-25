import { expect, test } from 'vitest';
import { labelRoom, priceAt, timeAt, toPlaces } from './chart-scale';

const END = 1_800_000_000_000;
const scale = { now: 1_800_000_100, end: END, seconds: 100, range: { min: 88, max: 212 } };
const line = [
  { time: END - 200_000, price: 500 },
  { time: END - 50_000, price: 150 },
  { time: END, price: 200 },
];

test('hovering a point gives back its own time and price', () => {
  const middle = toPlaces(scale, line).at(-2);
  expect(timeAt(scale, middle!.time)).toBeCloseTo(END - 50_000);
  expect(priceAt(scale, middle!.value)).toBeCloseTo(150);
});

test('the line ends at the live price', () => {
  expect(toPlaces(scale, line).at(-1)!.time).toBe(scale.now);
});

test('the prices fill the same height whatever the line does', () => {
  const values = toPlaces(scale, line).map(({ value }) => value);
  const [low, high] = [Math.min(...values), Math.max(...values)];
  // Liveline adds 1% above and below.
  expect(low - (high - low) * 0.01).toBeCloseTo(0);
  expect(high + (high - low) * 0.01).toBeCloseTo(1);
});

test('only long prices get more room for their labels', () => {
  expect(labelRoom(1048.2)).toBe(labelRoom(99_999.99));
  expect(labelRoom(1_234_567.89)).toBeGreaterThan(labelRoom(99_999.99));
});
