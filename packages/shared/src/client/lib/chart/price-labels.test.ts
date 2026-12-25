import { expect, test } from 'vitest';
import { formatNumber } from '../format';
import { priceLabels, priceRange } from './price-labels';

const DAY = 86_400_000;
const line = [
  { time: 0, price: 100 },
  { time: DAY / 2, price: 200 },
];
const range = { min: 88, max: 212 };
const shownLabels = (...options: Parameters<typeof priceLabels>) =>
  priceLabels(...options).filter(({ isShown }) => isShown);

test('the range leaves the same room around the line as the chart libraries', () => {
  expect(priceRange(line, 190, DAY / 1000)).toEqual(range);
});

test('the live price can stretch the range', () => {
  expect(priceRange(line, 300, DAY / 1000).max).toBe(324);
});

test('prices from before the period do not count', () => {
  const longer = [{ time: -2 * DAY, price: 900 }, ...line];
  expect(priceRange(longer, 190, DAY / 1000)).toEqual(range);
});

test('labels are round prices, placed where the chart draws them', () => {
  const labels = shownLabels(range, 190);
  expect(labels.map(({ price }) => price)).toEqual([200, 180, 160, 140, 120, 100]);
  expect(labels[0]!.position).toBeCloseTo(12 / 124);
});

test('a label under the live price is left out', () => {
  const prices = shownLabels(range, 161).map(({ price }) => price);
  expect(prices).toEqual([200, 180, 140, 120, 100]);
});

test('a label that the edge of the chart would cut off is left out', () => {
  const prices = shownLabels({ min: 99, max: 201 }, 150).map(({ price }) => price);
  expect(prices).toEqual([180, 160, 140, 120]);
});

test('cheap and expensive stocks get a similar number of labels', () => {
  for (const [min, max] of [
    [4.01, 4.09],
    [340.2, 343.8],
    [180, 1048],
  ] as const) {
    const { length } = shownLabels({ min, max }, max);
    expect(length).toBeGreaterThanOrEqual(3);
    expect(length).toBeLessThanOrEqual(8);
  }
});

test('a price that barely moves never gets the same label twice', () => {
  for (const [min, max] of [
    [345.66, 345.69],
    [0.004, 0.0043],
  ] as const) {
    const texts = shownLabels({ min, max }, max).map(({ price }) => formatNumber(price));
    expect(texts.length).toBeGreaterThan(1);
    expect(new Set(texts).size).toBe(texts.length);
  }
});

test('a price that never moved sits in the middle, with labels around it', () => {
  const flat = priceRange([{ time: 0, price: 100 }], 100, DAY / 1000);
  expect(flat).toEqual({ min: 99, max: 101 });
  expect(shownLabels(flat, 100).map(({ price }) => price)).toEqual([100.5, 99.5]);
});
