import { describe, expect, test, vi } from 'vitest';
import { CATALOG } from '../stocks/catalog';
import { SimulatedSource } from './simulated-source';

const SYMBOLS = CATALOG.map((stock) => stock.symbol);
const NOW = Date.UTC(2026, 11, 25, 9, 30, 12);
const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

const sourceAt = (time: number) => new SimulatedSource(() => time);
const quotesAt = (time: number) => sourceAt(time).getQuotes(SYMBOLS).quotes;

describe('SimulatedSource', () => {
  test('always labels its prices as simulated', async () => {
    const source = sourceAt(NOW);
    expect(source.getQuotes(SYMBOLS).source).toBe('simulated');
    expect((await source.getHistory('AAPL', '1D')).source).toBe('simulated');
  });

  test('gives the same prices after a restart', async () => {
    const before = quotesAt(NOW);
    vi.resetModules();
    const restarted = await import('./simulated-source');
    const source = new restarted.SimulatedSource(() => NOW);
    expect(source.getQuotes(SYMBOLS).quotes).toEqual(before);
  });

  test('moves most prices within ten seconds, by less than one percent', () => {
    const before = quotesAt(NOW);
    const after = quotesAt(NOW + 10_000);
    const changes = after.map(({ price }, index) => price / before[index]!.price - 1);

    expect(changes.filter((change) => change !== 0).length).toBeGreaterThan(SYMBOLS.length / 2);
    expect(Math.max(...changes.map(Math.abs))).toBeLessThan(0.01);
  });

  test('moves some stocks up while others go down', () => {
    const changes = quotesAt(NOW).map(({ price, previousClose }) => price - previousClose);
    expect(Math.max(...changes)).toBeGreaterThan(0);
    expect(Math.min(...changes)).toBeLessThan(0);
  });

  test('never moves two stocks together', async () => {
    const source = sourceAt(NOW);
    const charts = await Promise.all(SYMBOLS.map((symbol) => source.getHistory(symbol, '1D')));
    const rises = charts.map(({ points }) =>
      points.slice(1).map(({ price }, index) => price > points[index]!.price),
    );
    rises.forEach((rise, stock) => {
      for (const other of rises.slice(stock + 1)) {
        const same = rise.filter((isUp, index) => isUp === other[index]).length;
        expect(same / rise.length).toBeLessThan(0.7);
      }
    });
  });

  test('keeps the price between the low and the high', () => {
    let time = NOW;
    const source = new SimulatedSource(() => time);
    for (let hour = 0; hour < 48; hour++) {
      time = NOW + hour * HOUR;
      for (const { price, low, high, previousClose } of source.getQuotes(SYMBOLS).quotes) {
        expect(low).toBeLessThanOrEqual(Math.min(price, previousClose));
        expect(high).toBeGreaterThanOrEqual(Math.max(price, previousClose));
      }
    }
  });

  test('keeps every price of the last hour between the low and the high', () => {
    let time = NOW;
    const source = new SimulatedSource(() => time);
    const seen = new Map(SYMBOLS.map((symbol) => [symbol, [] as number[]]));
    for (; time < NOW + HOUR; time += 5000) {
      source
        .getQuotes(SYMBOLS)
        .quotes.forEach(({ symbol, price }) => seen.get(symbol)!.push(price));
    }
    for (const { symbol, low, high } of source.getQuotes(SYMBOLS).quotes) {
      expect(low).toBeLessThanOrEqual(Math.min(...seen.get(symbol)!));
      expect(high).toBeGreaterThanOrEqual(Math.max(...seen.get(symbol)!));
    }
  });

  test('forgets a high or low after a day', () => {
    let time = NOW;
    const source = new SimulatedSource(() => time);
    source.getQuotes(SYMBOLS);
    time += 2 * DAY;
    expect(source.getQuotes(SYMBOLS).quotes).toEqual(quotesAt(time));
  });

  test.each([
    ['1D', 1],
    ['1W', 7],
    ['1M', 30],
    ['1Y', 365],
    ['5Y', 1825],
  ] as const)('covers all of %s, in time order, up to the live price', async (period, days) => {
    const source = sourceAt(NOW);
    const [quote] = source.getQuotes(['AAPL']).quotes;
    const { points } = await source.getHistory('AAPL', period);
    const times = points.map((point) => point.time);

    expect(points.at(-1)).toEqual({ time: NOW, price: quote!.price });
    expect(times).toEqual([...new Set(times)].sort((a, b) => a - b));
    expect(points.length).toBeGreaterThan(100);
    expect(Math.round((NOW - times[0]!) / DAY)).toBeGreaterThanOrEqual(days);
    expect(NOW - times[1]!).toBeLessThan(days * DAY);
  });

  test('starts the 1D chart at the previous close, a day ago', async () => {
    const source = sourceAt(NOW);
    const [quote] = source.getQuotes(['AAPL']).quotes;
    const [first] = (await source.getHistory('AAPL', '1D')).points;

    expect(first!.price).toBe(quote!.previousClose);
    expect(NOW - first!.time).toBeGreaterThanOrEqual(DAY);
  });
});
