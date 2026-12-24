import { expect, test } from 'vitest';
import { priceLabels } from './price-labels';

const DAY = 86_400_000;
const line = [
  { time: 0, price: 100 },
  { time: DAY / 2, price: 200 },
];

test('labels are round prices, placed where the chart draws them', () => {
  const labels = priceLabels(line, 190, '1D', 0.05);
  expect(labels.map(({ price }) => price)).toEqual([200, 180, 160, 140, 120, 100]);
  expect(labels[0]!.position).toBeCloseTo(12 / 124);
});

test('a label under the live price is left out', () => {
  const prices = priceLabels(line, 161, '1D', 0.05).map(({ price }) => price);
  expect(prices).toEqual([200, 180, 140, 120, 100]);
});

test('prices from before the period do not count', () => {
  const longer = [{ time: -2 * DAY, price: 900 }, ...line];
  expect(priceLabels(longer, 190, '1D', 0.05)).toEqual(priceLabels(line, 190, '1D', 0.05));
});

test('cheap and expensive stocks get a similar number of labels', () => {
  for (const [low, high] of [
    [4.01, 4.09],
    [340.2, 343.8],
    [180, 1048],
  ] as const) {
    const { length } = priceLabels([{ time: 0, price: low }], high, '1D', 0.05);
    expect(length).toBeGreaterThanOrEqual(3);
    expect(length).toBeLessThanOrEqual(8);
  }
});

test('a price that never moved has no labels', () => {
  expect(priceLabels([], 100, '1D', 0.05)).toEqual([]);
});
