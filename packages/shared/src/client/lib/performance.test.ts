import { expect, test } from 'vitest';
import { changeBetween } from './format';
import {
  biggestMoves,
  changeOver,
  keyNumbers,
  performanceBars,
  risingSummary,
  yearRange,
} from './performance';

const quote = { symbol: 'AAPL', price: 110, previousClose: 100, high: 112, low: 99 };

const to = (price: number) => changeBetween(100, price);

test.each([
  [[to(110), to(90), to(120)], '1D', '2 of your 3 stocks are up today'],
  [[to(110), to(90)], '1W', '1 of your 2 stocks is up in the past week'],
  [[to(110), to(120)], '1Y', 'All of your stocks are up in the past year'],
  [[to(90), to(100)], '1D', 'None of your stocks are up today'],
  [[to(110)], '1D', 'Your stock is up today'],
  [[to(90)], '1D', "Your stock isn't up today"],
  [[to(110), undefined], '1M', undefined],
  [[], '1D', undefined],
] as const)('sums up %j over %s', (changes, period, summary) => {
  expect(risingSummary([...changes], period)).toBe(summary);
});

test("today's change needs no history, but a longer one does", () => {
  expect(changeOver('1D', quote)?.percent).toBe(10);
  expect(changeOver('1W', quote)).toBeUndefined();
  expect(changeOver('1W', quote, [{ time: 1, price: 88 }])?.percent).toBe(25);
});

test('puts the biggest moves first, up or down, using the newest prices', () => {
  const stock = (symbol: string) => ({ ...quote, symbol, name: symbol, exchange: 'Nasdaq' });
  const prices: Record<string, number> = { A: 101, B: 90, C: 105 };
  const moves = biggestMoves([stock('A'), stock('B'), stock('C')], (item) => ({
    ...item,
    price: prices[item.symbol]!,
  }));
  expect(moves.map(({ symbol }) => symbol)).toEqual(['B', 'C', 'A']);
});

test("the past year's range includes today", () => {
  const points = [
    { time: 1, price: 80 },
    { time: 2, price: 105 },
  ];
  expect(yearRange(points, quote)).toEqual({ low: 80, high: 112 });
});

test('there is no range without prices', () => {
  expect(yearRange([], quote)).toBeUndefined();
});

test('draws the largest change as a full bar and the others shorter', () => {
  const bars = performanceBars([
    { period: '1D', change: to(101), isPending: false },
    { period: '1Y', change: to(75), isPending: false },
    { period: '5Y', isPending: true },
  ]);
  expect(bars.map(({ share }) => share)).toEqual([0.2, 1, 0]);
  expect(bars.map(({ label, text }) => `${label}: ${text}`)).toEqual([
    'Today: up 1.00%',
    'Past year: down 25.00%',
    'Past 5 years: loading',
  ]);
});

test('has no bars when nothing moved', () => {
  const [bar] = performanceBars([{ period: '1D', change: to(100), isPending: false }]);
  expect(bar?.share).toBe(0);
});

test('leaves out the year until its prices have loaded', () => {
  const valueOf = (label: string, pastYear?: { low: number; high: number }) =>
    keyNumbers(quote, 'Nasdaq', pastYear).find((number) => number.label === label)?.value;
  expect(valueOf('Previous close')).toBe('$100.00');
  expect(valueOf('Year high')).toBeUndefined();
  expect(valueOf('Year high', { low: 80, high: 112 })).toBe('$112.00');
  expect(valueOf('Year low', { low: 80, high: 112 })).toBe('$80.00');
});
