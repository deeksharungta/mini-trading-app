import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { detailsFrom } from './details';

const MINUTE = 60_000;
const news = [{ id: 1, headline: 'Hello', source: 'Benzinga', url: 'https://news.test', time: 1 }];
const volume = { latest: 9, average: 8 };
const metrics = { marketCap: 5 };

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

test('one can fail while the others still show', async () => {
  const log = vi.fn();
  const getNews = vi.fn().mockRejectedValueOnce(new Error('Alpaca answered with 500'));
  getNews.mockResolvedValue(news);
  const loadDetails = detailsFrom({
    getNews,
    getVolume: async () => volume,
    getBeta: async () => 1.2,
    getMetrics: async () => metrics,
    log,
  });
  expect(await loadDetails('AAPL')).toEqual({
    symbol: 'AAPL',
    news: [],
    volume,
    beta: 1.2,
    metrics,
  });
  expect(log).toHaveBeenCalledWith('Alpaca answered with 500');
  expect(await loadDetails('AAPL')).toEqual({ symbol: 'AAPL', news, volume, beta: 1.2, metrics });
});

test('asks for news every 30 minutes and for metrics once a day, for each stock', async () => {
  const getNews = vi.fn(async () => news);
  const getMetrics = vi.fn(async () => metrics);
  const loadDetails = detailsFrom({ getNews, getMetrics });
  await Promise.all([loadDetails('AAPL'), loadDetails('AAPL'), loadDetails('MSFT')]);
  expect(getNews.mock.calls).toEqual([['AAPL'], ['MSFT']]);
  vi.advanceTimersByTime(30 * MINUTE);
  await loadDetails('AAPL');
  expect(getNews).toHaveBeenCalledTimes(3);
  expect(getMetrics).toHaveBeenCalledTimes(2);
  vi.advanceTimersByTime(24 * 60 * MINUTE);
  await loadDetails('AAPL');
  expect(getMetrics).toHaveBeenCalledTimes(3);
});
