import { afterEach, expect, test, vi } from 'vitest';
import { finnhubMetrics } from './metrics';

const getMetrics = finnhubMetrics('my-key');

function finnhubAnswers(body: unknown, status = 200) {
  const fakeFetch = vi.fn().mockResolvedValue(Response.json(body, { status }));
  vi.stubGlobal('fetch', fakeFetch);
  return fakeFetch;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

test('turns millions into full numbers, and keeps the key out of the address', async () => {
  const fakeFetch = finnhubAnswers({
    metric: {
      marketCapitalization: 5_020_000,
      peTTM: 38.52,
      epsTTM: 8.9,
      currentDividendYieldTTM: 0.31,
      beta: 1.1,
      '10DayAverageTradingVolume': 43.96,
    },
  });
  expect(await getMetrics('AAPL')).toEqual({
    marketCap: 5_020_000_000_000,
    peRatio: 38.52,
    earningsPerShare: 8.9,
    dividendYield: 0.31,
    beta: 1.1,
    averageVolume: 43_960_000,
  });
  const [url, options] = fakeFetch.mock.calls[0]!;
  expect(url).toBe('https://finnhub.io/api/v1/stock/metric?symbol=AAPL&metric=all');
  expect(options.headers).toEqual({ 'X-Finnhub-Token': 'my-key' });
});

test('leaves out a number that does not exist', async () => {
  finnhubAnswers({ metric: { currentDividendYieldTTM: null, beta: 1.2 } });
  const { dividendYield, peRatio, beta } = await getMetrics('AMZN');
  expect([dividendYield, peRatio, beta]).toEqual([undefined, undefined, 1.2]);
});

test('fails on an error or a broken answer', async () => {
  finnhubAnswers({}, 429);
  await expect(getMetrics('AAPL')).rejects.toThrow('Finnhub answered with 429');
  finnhubAnswers({ metric: { beta: 'high' } });
  await expect(getMetrics('AAPL')).rejects.toThrow();
});
