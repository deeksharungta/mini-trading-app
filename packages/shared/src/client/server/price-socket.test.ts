import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { FakeSocket, prices } from './fake-socket.fixture';
import { followPrices } from './price-socket';

const onPrices = vi.fn();
const onLost = vi.fn();
const follow = () =>
  followPrices({ serverUrl: 'https://server.test', symbols: ['AAPL', 'KO'], onPrices, onLost });

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('WebSocket', FakeSocket);
  vi.spyOn(Math, 'random').mockReturnValue(0);
  FakeSocket.all = [];
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

test('connects and asks for the stocks', () => {
  follow();
  expect(FakeSocket.latest.sent).toEqual([]);
  FakeSocket.latest.open();
  expect(FakeSocket.latest.url).toBe('wss://server.test/prices');
  expect(FakeSocket.latest.sent).toEqual([{ type: 'subscribe', symbols: ['AAPL', 'KO'] }]);
});

test('passes on prices and ignores everything else', () => {
  follow();
  const { latest } = FakeSocket;
  latest.receive('not json');
  latest.receive({ type: 'prices', source: 'simulated', quotes: [{ symbol: 'AAPL' }] });
  expect(onPrices).not.toHaveBeenCalled();
  latest.receive(prices);
  expect(onPrices).toHaveBeenCalledExactlyOnceWith(prices);
});

test('says why the server refused a request', () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  follow();
  FakeSocket.latest.receive({ type: 'error', message: 'Unknown stock: NOPE' });
  expect(warn).toHaveBeenCalledWith(expect.stringContaining('Unknown stock: NOPE'));
  expect(onPrices).not.toHaveBeenCalled();
});

test('waits longer after each failed try, up to 30 seconds', () => {
  follow();
  for (const seconds of [1, 2, 4, 8, 16, 30, 30]) {
    const tries = FakeSocket.all.length;
    FakeSocket.latest.drop();
    vi.advanceTimersByTime(seconds * 1000 - 1);
    expect(FakeSocket.all).toHaveLength(tries);
    vi.advanceTimersByTime(1);
    expect(FakeSocket.all).toHaveLength(tries + 1);
  }
  expect(onLost).toHaveBeenCalledTimes(7);
});

test('goes back to a short wait once prices arrive', () => {
  follow();
  FakeSocket.latest.drop();
  vi.advanceTimersByTime(1000);
  FakeSocket.latest.receive(prices);
  FakeSocket.latest.drop();
  vi.advanceTimersByTime(1000);
  expect(FakeSocket.all).toHaveLength(3);
});

test('varies the wait, so the apps do not all return at once', () => {
  vi.mocked(Math.random).mockReturnValue(1);
  follow();
  FakeSocket.latest.drop();
  vi.advanceTimersByTime(749);
  expect(FakeSocket.all).toHaveLength(1);
  vi.advanceTimersByTime(1);
  expect(FakeSocket.all).toHaveLength(2);
});

test('reconnects after 30 seconds without prices, even while still connecting', () => {
  follow();
  const [first] = FakeSocket.all;
  vi.advanceTimersByTime(31_000);
  expect(onLost).toHaveBeenCalledOnce();
  expect(FakeSocket.all).toHaveLength(2);
  // On Android the first one can still open late.
  first!.open();
  expect(first).toMatchObject({ isClosed: true, sent: [] });
  expect(FakeSocket.latest.isClosed).toBe(false);
  expect(onLost).toHaveBeenCalledOnce();
});

test('ignores the old connection after reconnecting', () => {
  follow();
  const [first] = FakeSocket.all;
  first!.drop();
  vi.advanceTimersByTime(1000);
  first!.receive(prices);
  first!.drop();
  expect(onPrices).not.toHaveBeenCalled();
  expect(onLost).toHaveBeenCalledOnce();
});

test('reconnects when only broken messages arrive', () => {
  follow();
  vi.advanceTimersByTime(20_000);
  FakeSocket.latest.receive('not json');
  vi.advanceTimersByTime(10_000);
  expect(onLost).toHaveBeenCalledOnce();
});

test('stays connected while prices keep arriving', () => {
  follow();
  for (let second = 0; second < 60; second += 20) {
    vi.advanceTimersByTime(20_000);
    FakeSocket.latest.receive(prices);
  }
  expect(FakeSocket.all).toHaveLength(1);
});

test('stops for good when asked to', () => {
  const stop = follow();
  FakeSocket.latest.open();
  stop();
  expect(FakeSocket.latest.isClosed).toBe(true);
  vi.advanceTimersByTime(120_000);
  expect(FakeSocket.all).toHaveLength(1);
  expect(onLost).not.toHaveBeenCalled();
});
