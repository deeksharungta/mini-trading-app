import { afterEach, expect, test, vi } from 'vitest';
import { addressOf, fetchDetails, fetchHistories, fetchHistory, fetchStocks } from './requests';

const SERVER = 'http://server.test';
const apple = {
  symbol: 'AAPL',
  name: 'Apple',
  exchange: 'Nasdaq',
  price: 232,
  previousClose: 230,
  high: 233,
  low: 229,
};
const history = {
  source: 'simulated',
  symbol: 'AAPL',
  period: '1W',
  points: [{ time: 1, price: 230, open: 229, high: 231, low: 228 }],
};

function serverAnswers(body: unknown, status = 200) {
  const fakeFetch = vi.fn(async (_url: string, _options: RequestInit) =>
    Response.json(body, { status }),
  );
  vi.stubGlobal('fetch', fakeFetch);
  return fakeFetch;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

test('works with and without a slash at the end of the server address', () => {
  expect(addressOf('https://server.test', '/stocks')).toBe('https://server.test/stocks');
  expect(addressOf('https://server.test/', '/stocks')).toBe('https://server.test/stocks');
});

test('loads the stocks', async () => {
  const fakeFetch = serverAnswers({ source: 'simulated', stocks: [apple] });
  expect(await fetchStocks(SERVER)).toEqual({ source: 'simulated', stocks: [apple] });
  expect(fakeFetch.mock.calls[0]![0]).toBe('http://server.test/stocks');
});

test("loads a stock's history for one period", async () => {
  const fakeFetch = serverAnswers(history);
  expect(await fetchHistory(SERVER, 'simulated', 'AAPL', '1W')).toEqual(history);
  expect(fakeFetch.mock.calls[0]![0]).toBe('http://server.test/stocks/AAPL/history?period=1W');
});

test("loads a stock's company numbers, and refuses one that isn't a number", async () => {
  serverAnswers({ symbol: 'AAPL', beta: 1.2 });
  expect(await fetchDetails(SERVER, 'AAPL')).toEqual({ symbol: 'AAPL', beta: 1.2 });
  serverAnswers({ symbol: 'AAPL', beta: 'high' });
  await expect(fetchDetails(SERVER, 'AAPL')).rejects.toThrow();
});

test('fails when the server answers with an error', async () => {
  serverAnswers({ message: 'Unknown stock' }, 404);
  await expect(fetchStocks(SERVER)).rejects.toThrow('404');
});

test('fails when the server is off', async () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('fetch failed')));
  await expect(fetchStocks(SERVER)).rejects.toThrow('fetch failed');
});

test('fails when a price is missing', async () => {
  serverAnswers({ source: 'simulated', stocks: [{ ...apple, price: undefined }] });
  await expect(fetchStocks(SERVER)).rejects.toThrow();
  serverAnswers({ ...history, points: [{ time: 1, price: 230 }] });
  await expect(fetchHistory(SERVER, 'simulated', 'AAPL', '1W')).rejects.toThrow();
});

test('never returns simulated history as live', async () => {
  serverAnswers(history);
  await expect(fetchHistory(SERVER, 'live', 'AAPL', '1W')).rejects.toThrow('Expected live prices');
  serverAnswers({ source: 'simulated', period: '1D', histories: {} });
  await expect(fetchHistories(SERVER, 'live', '1D')).rejects.toThrow('Expected live prices');
});

test('gives up after 10 seconds', async () => {
  const timeout = vi.spyOn(AbortSignal, 'timeout');
  const fakeFetch = serverAnswers({ source: 'simulated', stocks: [] });
  await fetchStocks(SERVER);
  expect(timeout).toHaveBeenCalledWith(10_000);
  expect(fakeFetch.mock.calls[0]![1].signal).toBe(timeout.mock.results[0]!.value);
});
