import { expect, test } from 'vitest';
import { keyNumbers } from './key-numbers';

const quote = { symbol: 'AAPL', price: 110, previousClose: 100, high: 112, low: 99 };

test('leaves out the year until its prices have loaded', () => {
  const valueOf = (label: string, pastYear?: { low: number; high: number }) =>
    keyNumbers({ quote, pastYear }).find((number) => number.label === label)?.value;
  expect(valueOf("Today's high")).toBe('$112.00');
  expect(valueOf('Year high')).toBeUndefined();
  expect(valueOf('Year high', { low: 80, high: 112 })).toBe('$112.00');
  expect(valueOf('Year low', { low: 80, high: 112 })).toBe('$80.00');
});

test('shows only the numbers the server has', () => {
  const labels = (extra: object) => {
    const facts = keyNumbers({ quote, ...extra });
    return facts.slice(5).map(({ label, value }) => `${label} ${value}`);
  };
  expect(labels({})).toEqual([]);
  expect(labels({ volume: 31_250_000 })).toEqual(['Volume 31.25M']);
  expect(labels({ beta: 1.234 })).toEqual(['Beta 1.23']);
  expect(labels({ metrics: { marketCap: 5.02e12 } })).toEqual([
    'Market cap $5.02T',
    'P/E ratio –',
    'Dividend yield –',
  ]);
});
