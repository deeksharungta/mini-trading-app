import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { LAST_PRICE, startPrices } from './start-prices.fixture';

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
  const { followTrades, source, price } = await startPrices({ isOpen: false });
  expect(source()).toBe('simulated');
  expect(price()).toBe(LAST_PRICE);
  expect(followTrades).not.toHaveBeenCalled();
});

test('switches when the market closes and opens', async () => {
  const { market, stream, closeStream, source } = await startPrices();
  await stream().onReady();
  market.isMarketOpen.mockResolvedValue(false);
  await vi.advanceTimersByTimeAsync(60_000);
  expect(source()).toBe('simulated');
  expect(closeStream).toHaveBeenCalledOnce();

  market.isMarketOpen.mockResolvedValue(true);
  await vi.advanceTimersByTimeAsync(60_000);
  await stream().onReady();
  expect(source()).toBe('live');
});

test('starts simulated prices again from a trading day that nobody watched', async () => {
  const { market, stream, source, price } = await startPrices();
  expect(source()).toBe('simulated');
  await stream().onReady();
  stream().onTrade('AAPL', 600);
  market.isMarketOpen.mockResolvedValue(false);
  await vi.advanceTimersByTimeAsync(60_000);
  expect([source(), price()]).toEqual(['simulated', 600]);
});

test('keeps the last real prices for 30 seconds, even when a reconnect fails', async () => {
  const { stream, followTrades, source, price } = await startPrices();
  expect(source()).toBe('simulated');
  await stream().onReady();
  stream().onTrade('AAPL', 600);
  stream().onLost();
  await vi.advanceTimersByTimeAsync(5_000);
  expect(followTrades).toHaveBeenCalledTimes(2);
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
  const { market, stream, closeStream } = await startPrices();
  const failLate = () => new Promise((_, reject) => setTimeout(reject, 10_000, new Error('late')));
  market.getQuotes.mockImplementationOnce(failLate);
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
  const { market, log, source } = await startPrices({
    error: new Error('Alpaca answered with 401'),
  });
  await vi.advanceTimersByTimeAsync(5 * 60_000);
  expect(source()).toBe('simulated');
  expect(market.isMarketOpen).toHaveBeenCalledTimes(6);
  expect(log.mock.calls).toEqual([['Alpaca answered with 401']]);
});

test('says when it switches, and only then', async () => {
  const { market, stream, source, onSwitch } = await startPrices();
  source();
  await stream().onReady();
  source();
  source();
  market.isMarketOpen.mockResolvedValue(false);
  await vi.advanceTimersByTimeAsync(60_000);
  source();
  expect(onSwitch.mock.calls).toEqual([['live'], ['simulated']]);
});
