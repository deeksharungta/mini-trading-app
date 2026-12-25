import { expect, test } from 'vitest';
import { keyNumbers } from './key-numbers';

const quote = { symbol: 'AAPL', price: 110, previousClose: 100, high: 112, low: 99 };

test('leaves out the year until its prices have loaded', () => {
  const valueOf = (label: string, pastYear?: { low: number; high: number }) =>
    keyNumbers({ quote, exchange: 'Nasdaq', pastYear }).find((number) => number.label === label)
      ?.value;
  expect(valueOf('Previous close')).toBe('$100.00');
  expect(valueOf('Year high')).toBeUndefined();
  expect(valueOf('Year high', { low: 80, high: 112 })).toBe('$112.00');
  expect(valueOf('Year low', { low: 80, high: 112 })).toBe('$80.00');
});

test('shows only the numbers the server has', () => {
  const labels = (extra: object) => {
    const facts = keyNumbers({ quote, exchange: 'Nasdaq', ...extra });
    return facts.slice(6).map(({ label, value }) => `${label} ${value}`);
  };
  const volume = { latest: 31_250_000, average: 43_960_000 };
  expect(labels({})).toEqual(['Exchange Nasdaq']);
  expect(labels({ volume })).toEqual(['Volume 31.25M', 'Average volume 43.96M', 'Exchange Nasdaq']);
  expect(labels({ beta: 1.234 })).toEqual(['Beta 1.23', 'Exchange Nasdaq']);
  expect(labels({ metrics: { marketCap: 5.02e12, earningsPerShare: -1.5 } })).toEqual([
    'Market cap $5.02T',
    'P/E ratio –',
    'Earnings per share −$1.50',
    'Dividend yield –',
    'Exchange Nasdaq',
  ]);
});
