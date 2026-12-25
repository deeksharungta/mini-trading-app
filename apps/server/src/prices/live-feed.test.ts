import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { SYMBOLS } from '../stocks/catalog';
import { startPrices } from './start-prices.fixture';

vi.mock('../alpaca/trade-stream');

const quoteAt = (symbol: string, price: number) => ({
  symbol,
  price,
  previousClose: 100,
  high: price,
  low: price,
});

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

test("takes yesterday's price out of today's low within a minute", async () => {
  const { prices, alpaca, stream } = await startPrices();
  await stream().onReady();
  alpaca.getQuotes.mockResolvedValue([quoteAt('AAPL', 505)]);
  await vi.advanceTimersByTimeAsync(60_000);
  expect(prices.getQuotes(['AAPL']).quotes).toEqual([quoteAt('AAPL', 505)]);
});

test('one stock without a price is left out and logged, and the others stay live', async () => {
  const quotes = SYMBOLS.filter((symbol) => symbol !== 'UBER').map((symbol) =>
    quoteAt(symbol, 100),
  );
  const { prices, log, stream } = await startPrices({ quotes });
  expect(prices.getQuotes(['UBER']).quotes[0]!.price).toBeGreaterThan(0);
  await stream().onReady();
  expect(prices.getQuotes(['AAPL', 'UBER'])).toEqual({ source: 'live', quotes: [quotes[0]] });
  expect(log).toHaveBeenCalledWith('Alpaca has no price for UBER');
});
