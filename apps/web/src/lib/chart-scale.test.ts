import { expect, test } from 'vitest';
import { placeOfPrice, priceAt, timeAt, toFixedPlaces, toPlaces } from './chart-scale';

const END = 1_800_000_000_000;
const scale = { now: 1_800_000_100, end: END, seconds: 100, range: { min: 88, max: 212 } };
const line = [
  { time: END - 200_000, price: 500 },
  { time: END - 50_000, price: 150 },
  { time: END, price: 200 },
];

test('hovering a point gives back its own time and price', () => {
  const [, middle] = toPlaces(scale, line);
  expect(timeAt(scale, middle!.time)).toBeCloseTo(END - 50_000);
  expect(priceAt(scale, middle!.value)).toBeCloseTo(150);
});

test('the line ends at the live price', () => {
  expect(toPlaces(scale, line).at(-1)!.time).toBe(scale.now);
});

test('during a zoom, the height stays the same whatever the line does', () => {
  const values = toFixedPlaces(scale, line).map(({ value }) => value);
  expect(Math.min(...values)).toBeCloseTo(placeOfPrice(scale, 100));
  expect(Math.max(...values)).toBeCloseTo(placeOfPrice(scale, 200));
});
