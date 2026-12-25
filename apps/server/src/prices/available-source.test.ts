import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import type { AlpacaRequests } from '../alpaca/requests';
import { openTradeStream } from '../alpaca/trade-stream';
import { SYMBOLS } from '../stocks/catalog';
import { AvailableSource } from './available-source';
import { LiveFeed } from './live-feed';

vi.mock('../alpaca/trade-stream');

const LAST_PRICE = 500;
const quotes = SYMBOLS.map((symbol) => ({
  symbol,
  price: LAST_PRICE,
  previousClose: 490,
  high: 510,
  low: 480,
}));

async function startPrices({ isOpen = true, error }: { isOpen?: boolean; error?: Error } = {}) {
  const answer = (value: unknown) => vi.fn(async () => (error ? Promise.reject(error) : value));
  const alpaca = { isMarketOpen: answer(isOpen), getQuotes: answer(quotes) };
  const closeStream = vi.fn();
  const openStream = vi.mocked(openTradeStream).mockReset();
  openStream.mockImplementation(() => () => closeStream());
  const log = vi.fn();
  const feed = new LiveFeed({ id: '', secret: '' }, log, alpaca as unknown as AlpacaRequests);
  const prices = new AvailableSource(feed);
  await feed.start();
  return {
    alpaca,
    log,
    openStream,
    closeStream,
    stream: () => openStream.mock.lastCall![0],
    source: () => prices.getQuotes(['AAPL']).source,
    price: () => prices.getQuotes(['AAPL']).quotes[0]!.price,
  };
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

test('shows real prices once the stream is ready', async () => {
  const { stream, source, price } = await startPrices();
  expect(source()).toBe('simulated');
  await stream().onReady();
  stream().onTrade('AAPL', 501);
  expect(source()).toBe('live');
  expect(price()).toBe(501);
});

test('starts simulated prices from the last real price while the market is closed', async () => {
  const { openStream, source, price } = await startPrices({ isOpen: false });
  expect(source()).toBe('simulated');
  expect(price()).toBe(LAST_PRICE);
  expect(openStream).not.toHaveBeenCalled();
});

test('switches when the market closes and opens', async () => {
  const { alpaca, stream, closeStream, source } = await startPrices();
  await stream().onReady();
  alpaca.isMarketOpen.mockResolvedValue(false);
  await vi.advanceTimersByTimeAsync(60_000);
  expect(source()).toBe('simulated');
  expect(closeStream).toHaveBeenCalledOnce();

  alpaca.isMarketOpen.mockResolvedValue(true);
  await vi.advanceTimersByTimeAsync(60_000);
  await stream().onReady();
  expect(source()).toBe('live');
});

test('starts simulated prices again from a trading day that nobody watched', async () => {
  const { alpaca, stream, source, price } = await startPrices();
  expect(source()).toBe('simulated');
  await stream().onReady();
  stream().onTrade('AAPL', 600);
  alpaca.isMarketOpen.mockResolvedValue(false);
  await vi.advanceTimersByTimeAsync(60_000);
  expect([source(), price()]).toEqual(['simulated', 600]);
});

test('keeps the last real prices for 30 seconds, even when a reconnect fails', async () => {
  const { stream, openStream, source, price } = await startPrices();
  expect(source()).toBe('simulated');
  await stream().onReady();
  stream().onTrade('AAPL', 600);
  stream().onLost();
  await vi.advanceTimersByTimeAsync(5_000);
  expect(openStream).toHaveBeenCalledTimes(2);
  stream().onLost(406);
  await vi.advanceTimersByTimeAsync(24_999);
  expect([source(), price()]).toEqual(['live', 600]);
  await vi.advanceTimersByTimeAsync(1);
  expect([source(), price()]).toEqual(['simulated', 600]);
  await stream().onReady();
  expect(source()).toBe('live');
});

test('stays simulated when the stream closes before its prices have loaded', async () => {
  const { stream, source } = await startPrices();
  const loading = stream().onReady();
  stream().onLost(406);
  await loading;
  expect(source()).toBe('simulated');
});

test('keeps the new stream when the old one fails late', async () => {
  const { alpaca, stream, closeStream } = await startPrices();
  const failLate = () => new Promise((_, reject) => setTimeout(reject, 10_000, new Error('late')));
  alpaca.getQuotes.mockImplementationOnce(failLate);
  void stream().onReady();
  stream().onLost();
  await vi.advanceTimersByTimeAsync(5_000);
  await stream().onReady();
  await vi.advanceTimersByTimeAsync(5_000);
  expect(closeStream).toHaveBeenCalledOnce();
});

test('logs every time the connection is lost', async () => {
  const { stream, log } = await startPrices();
  for (let times = 1; times <= 2; times++) {
    await stream().onReady();
    stream().onLost();
    await vi.advanceTimersByTimeAsync(5_000);
    expect(log).toHaveBeenCalledTimes(times);
  }
});

test('uses simulated prices when Alpaca refuses the key, and logs it once', async () => {
  const { alpaca, log, source } = await startPrices({
    error: new Error('Alpaca answered with 401'),
  });
  await vi.advanceTimersByTimeAsync(5 * 60_000);
  expect(source()).toBe('simulated');
  expect(alpaca.isMarketOpen).toHaveBeenCalledTimes(6);
  expect(log.mock.calls).toEqual([['Alpaca answered with 401']]);
});
