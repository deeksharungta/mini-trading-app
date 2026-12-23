import { PERIODS } from '@mini-trading/shared';
import { describe, expect, test } from 'vitest';
import { CATALOG } from '../stocks/catalog';
import { SimulatedSource } from './simulated-source';

const SYMBOLS = CATALOG.map((stock) => stock.symbol);
const NOW = Date.UTC(2026, 11, 25, 9, 30, 12);
const DAY = 24 * 60 * 60 * 1000;

const sourceAt = (time: number) => new SimulatedSource(() => time);
const quotesAt = (time: number) => sourceAt(time).getQuotes(SYMBOLS).quotes;

describe('SimulatedSource', () => {
  test('always labels its prices as simulated', async () => {
    const source = sourceAt(NOW);
    expect(source.getQuotes(SYMBOLS).source).toBe('simulated');
    expect((await source.getHistory('AAPL', '1D')).source).toBe('simulated');
  });

  test('gives the same prices after a restart', () => {
    expect(quotesAt(NOW)).toEqual(quotesAt(NOW));
  });

  test('moves most prices within ten seconds, by less than one percent', () => {
    const before = quotesAt(NOW);
    const after = quotesAt(NOW + 10_000);
    const changes = after.map(({ price }, index) => price / before[index]!.price - 1);

    expect(changes.filter((change) => change !== 0).length).toBeGreaterThan(SYMBOLS.length / 2);
    expect(Math.max(...changes.map(Math.abs))).toBeLessThan(0.01);
  });

  test('keeps the price between the low and the high', () => {
    let time = NOW;
    const source = new SimulatedSource(() => time);
    for (let hour = 0; hour < 48; hour++) {
      time = NOW + hour * 60 * 60 * 1000;
      for (const { price, low, high, previousClose } of source.getQuotes(SYMBOLS).quotes) {
        expect(low).toBeLessThanOrEqual(Math.min(price, previousClose));
        expect(high).toBeGreaterThanOrEqual(Math.max(price, previousClose));
      }
    }
  });

  test('never takes back a high or low within five minutes', () => {
    let time = NOW - 12_000;
    const source = new SimulatedSource(() => time);
    let before = source.getQuotes(SYMBOLS).quotes;
    for (let second = 1; second < 300; second++) {
      time += 1000;
      const after = source.getQuotes(SYMBOLS).quotes;
      after.forEach(({ high, low }, index) => {
        expect(high).toBeGreaterThanOrEqual(before[index]!.high);
        expect(low).toBeLessThanOrEqual(before[index]!.low);
      });
      before = after;
    }
  });

  test.each(PERIODS)('ends the %s chart at the live price, in time order', async (period) => {
    const source = sourceAt(NOW);
    const [quote] = source.getQuotes(['AAPL']).quotes;
    const { points } = await source.getHistory('AAPL', period);
    const times = points.map((point) => point.time);

    expect(points.at(-1)).toEqual({ time: NOW, price: quote!.price });
    expect(times).toEqual([...new Set(times)].sort((a, b) => a - b));
    expect(points.length).toBeGreaterThan(100);
  });

  test('starts the 1D chart at the previous close, a day ago', async () => {
    const source = sourceAt(NOW);
    const [quote] = source.getQuotes(['AAPL']).quotes;
    const [first] = (await source.getHistory('AAPL', '1D')).points;

    expect(first!.price).toBe(quote!.previousClose);
    expect(NOW - first!.time).toBeGreaterThanOrEqual(DAY);
  });
});
