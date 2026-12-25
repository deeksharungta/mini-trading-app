import { expect, test } from 'vitest';
import { keyNumbers } from './key-numbers';

const quote = { symbol: 'AAPL', price: 110, previousClose: 100, high: 112, low: 99 };

test('leaves out the year until its prices have loaded', () => {
  const valueOf = (label: string, pastYear?: { low: number; high: number }) =>
    keyNumbers(quote, 'Nasdaq', pastYear).find((number) => number.label === label)?.value;
  expect(valueOf('Previous close')).toBe('$100.00');
  expect(valueOf('Year high')).toBeUndefined();
  expect(valueOf('Year high', { low: 80, high: 112 })).toBe('$112.00');
  expect(valueOf('Year low', { low: 80, high: 112 })).toBe('$80.00');
});

test('adds company numbers only when the server has them', () => {
  expect(keyNumbers(quote, 'Nasdaq')).toHaveLength(6);
  const metrics = { marketCap: 5.02e12, averageVolume: 43_960_000, earningsPerShare: -1.5 };
  const added = keyNumbers(quote, 'Nasdaq', undefined, metrics).slice(6);
  expect(added.map(({ label, value }) => `${label} ${value}`)).toEqual([
    'Market cap $5.02T',
    'Average volume 43.96M',
    'P/E ratio –',
    'Earnings per share −$1.50',
    'Dividend yield –',
    'Beta –',
  ]);
});
