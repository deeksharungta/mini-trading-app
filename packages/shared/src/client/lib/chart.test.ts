import { expect, test } from 'vitest';
import {
  chartSummary,
  formatTime,
  pairLines,
  PERIOD_INFO,
  periodChange,
  periodLines,
  showPeriod,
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

test("each period's line has its own detail, then the older prices of longer ones", () => {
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
  expect(periodLines([day, week])).toEqual([[week[0], ...day], week]);
});

test('pairs a detailed line with a simple one, on the same times', () => {
  const detailed = [
    { time: 0, price: 10 },
    { time: 5, price: 30 },
    { time: 10, price: 20 },
  ];
  const simple = [
    { time: 0, price: 10 },
    { time: 10, price: 20 },
  ];
  expect(pairLines(detailed, simple)).toEqual([
    { time: 0, from: 10, to: 10 },
    { time: 5, from: 30, to: 15 },
    { time: 10, from: 20, to: 20 },
  ]);
});

test('a line that starts later or ends earlier keeps its first and last price', () => {
  const long = [
    { time: 0, price: 1 },
    { time: 10, price: 2 },
  ];
  const short = [{ time: 5, price: 7 }];
  expect(pairLines(long, short).map(({ to }) => to)).toEqual([7, 7, 7]);
});

const settled = { period: '1D', labelPeriod: '1D', isZooming: false } as const;
const day = [{ time: 1, price: 100 }];
const week = [{ time: 0, price: 90 }];

test('zooms from the old period to the new one', () => {
  expect(showPeriod(settled, '1W', [day, week])).toEqual({
    period: '1W',
    labelPeriod: '1D',
    isZooming: true,
  });
});

test('keeps the old period until the new one has loaded', () => {
  expect(showPeriod(settled, '1W', [day, undefined])).toBe(settled);
});

test('lets a running zoom finish first', () => {
  const zooming = { ...settled, isZooming: true };
  expect(showPeriod(zooming, '1W', [day, week])).toBe(zooming);
});

test('shows the new period without a zoom when the old one never loaded', () => {
  expect(showPeriod(settled, '1W', [undefined, week])).toEqual({
    period: '1W',
    labelPeriod: '1W',
    isZooming: false,
  });
});
