import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import type { AlpacaRequests } from '../alpaca/requests';
import { LiveSource } from './live-source';

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const NOW = Date.UTC(2026, 11, 23, 15);
const singlePrice = (time: number, price: number) => ({
  time,
  price,
  open: price,
  high: price,
  low: price,
});
const apple = { symbol: 'AAPL', price: 232, previousClose: 230, high: 233, low: 229 };

async function createSource() {
  const alpaca = {
    getQuotes: vi.fn().mockResolvedValue([apple]),
    getHistories: vi.fn().mockResolvedValue({ AAPL: [singlePrice(NOW - DAY, 231)] }),
  };
  const source = new LiveSource(alpaca as unknown as AlpacaRequests);
  await source.loadQuotes();
  return { source, alpaca };
}

beforeEach(() => {
  vi.useFakeTimers({ now: NOW });
});

afterEach(() => {
  vi.useRealTimers();
});

test('every trade moves the price, and the high and low when it passes them', async () => {
  const { source } = await createSource();
  const quote = () => source.getQuotes(['AAPL']).quotes[0];
  expect(source.lastTradeAt).toBeUndefined();
  source.addTrade('AAPL', 235);
  expect(source.lastTradeAt).toEqual(new Date(NOW));
  expect(quote()).toEqual({ ...apple, price: 235, high: 235 });
  source.addTrade('AAPL', 228);
  source.addTrade('UNKNOWN', 1);
  expect(quote()).toEqual({ ...apple, price: 228, high: 235, low: 228 });
});

test('a chart ends at the live price', async () => {
  const { source } = await createSource();
  source.addTrade('AAPL', 235);
  expect(await source.getHistory('AAPL', '1D')).toEqual({
    source: 'live',
    points: [singlePrice(NOW - DAY, 231), singlePrice(NOW, 235)],
  });
});

test('1D starts from the last close when nothing was traded yesterday', async () => {
  const { source, alpaca } = await createSource();
  alpaca.getHistories.mockResolvedValue({ AAPL: [singlePrice(NOW - MINUTE, 231)] });
  const { points } = await source.getHistory('AAPL', '1D');
  expect(points).toHaveLength(3);
  expect(points[0]).toEqual(singlePrice(NOW - 6 * MINUTE, 230));
});

test('1D is a line from the last close when there are no trades yet', async () => {
  const { source, alpaca } = await createSource();
  alpaca.getHistories.mockResolvedValue({});
  const { points } = await source.getHistory('AAPL', '1D');
  expect(points).toEqual([singlePrice(NOW - 5 * MINUTE, 230), singlePrice(NOW, 232)]);
});

test('keeps the last prices when loading them again fails', async () => {
  const { source, alpaca } = await createSource();
  alpaca.getQuotes.mockRejectedValueOnce(new Error('Alpaca answered with 500'));
  await expect(source.loadQuotes()).rejects.toThrow();
  expect(source.getQuotes(['AAPL']).quotes).toEqual([apple]);
});

test('asks for each history once a minute, or again after it fails', async () => {
  const { source, alpaca } = await createSource();
  alpaca.getHistories.mockRejectedValueOnce(new Error('Alpaca answered with 500'));
  await expect(source.getHistory('AAPL', '1Y')).rejects.toThrow();
  await Promise.all([source.getHistory('AAPL', '1Y'), source.getHistory('AAPL', '1Y')]);
  expect(alpaca.getHistories).toHaveBeenCalledTimes(2);
  vi.advanceTimersByTime(MINUTE);
  await source.getHistory('AAPL', '1Y');
  expect(alpaca.getHistories).toHaveBeenCalledTimes(3);
});
