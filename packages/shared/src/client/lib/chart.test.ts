import { expect, test } from 'vitest';
import {
  chartSummary,
  formatTime,
  joinHistories,
  PERIOD_INFO,
  periodChange,
  windowSeconds,
} from './chart';

const quote = { symbol: 'AAPL', price: 110, previousClose: 100, high: 112, low: 99 };
const points = [
  { time: 1, price: 80 },
  { time: 2, price: 110 },
];

test("today is measured from yesterday's close", () => {
  expect(periodChange('1D', quote, points)?.amount).toBe(10);
});

test('longer periods are measured from their first price', () => {
  expect(periodChange('1Y', quote, points)?.amount).toBe(30);
});

test('a period without prices has no change', () => {
  expect(periodChange('1Y', quote, [])).toBeUndefined();
});

test('long periods are widened to show their oldest prices, short ones are not', () => {
  const day = 86_400;
  expect(windowSeconds('1W', 0.05)).toBe(7 * day);
  expect(windowSeconds('1M', 0.05) * 0.95).toBeCloseTo(30 * day);
});

test('shows the time on short periods and the year on long ones', () => {
  const time = new Date(2026, 11, 23, 14, 5).getTime();
  expect(formatTime(time, PERIOD_INFO['1D'].pointTime)).toBe('14:05');
  expect(formatTime(time, PERIOD_INFO['1Y'].pointTime)).toBe('23 Dec 2026');
});

test('describes the chart for screen readers', () => {
  const change = { amount: 10, percent: 10, direction: 'up' as const };
  expect(chartSummary('Apple', '1D', change, 110)).toBe(
    'Apple chart, today: up 10.00%, now $110.00',
  );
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
