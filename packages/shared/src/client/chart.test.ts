import { expect, test } from 'vitest';
import { joinHistories, startPrice } from './chart';

const quote = { symbol: 'AAPL', price: 110, previousClose: 100, high: 112, low: 99 };
const points = [
  { time: 1, price: 80 },
  { time: 2, price: 110 },
];

test("today is measured from yesterday's close", () => {
  expect(startPrice('1D', quote, points)).toBe(100);
});

test('longer periods are measured from their first price', () => {
  expect(startPrice('1Y', quote, points)).toBe(80);
});

test('joins periods into one line, keeping the detail of the shorter one', () => {
  const day = [
    { time: 90, price: 11 },
    { time: 95, price: 12 },
    { time: 100, price: 13 },
  ];
  const week = [
    { time: 50, price: 10 },
    { time: 92, price: 99 },
    { time: 100, price: 13 },
  ];
  expect(joinHistories([day, week])).toEqual([week[0], ...day]);
});
