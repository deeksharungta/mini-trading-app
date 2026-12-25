import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { detailsFrom } from './details';

const MINUTE = 60_000;
const volume = 9;
const metrics = { marketCap: 5 };

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

test('one can fail while the others still show', async () => {
  const log = vi.fn();
  const getVolume = vi.fn().mockRejectedValueOnce(new Error('Alpaca answered with 500'));
  getVolume.mockResolvedValue(volume);
  const loadDetails = detailsFrom({
    getVolume,
    getBeta: async () => 1.2,
    getMetrics: async () => metrics,
    log,
  });
  expect(await loadDetails('AAPL')).toEqual({ symbol: 'AAPL', beta: 1.2, metrics });
  expect(log).toHaveBeenCalledWith('Alpaca answered with 500');
  expect(await loadDetails('AAPL')).toEqual({ symbol: 'AAPL', volume, beta: 1.2, metrics });
});

test('asks for volume every 10 minutes and for metrics once a day, for each stock', async () => {
  const getVolume = vi.fn(async () => volume);
  const getMetrics = vi.fn(async () => metrics);
  const loadDetails = detailsFrom({ getVolume, getMetrics });
  await Promise.all([loadDetails('AAPL'), loadDetails('AAPL'), loadDetails('MSFT')]);
  expect(getVolume.mock.calls).toEqual([['AAPL'], ['MSFT']]);
  vi.advanceTimersByTime(10 * MINUTE);
  await loadDetails('AAPL');
  expect(getVolume).toHaveBeenCalledTimes(3);
  expect(getMetrics).toHaveBeenCalledTimes(2);
  vi.advanceTimersByTime(24 * 60 * MINUTE);
  await loadDetails('AAPL');
  expect(getMetrics).toHaveBeenCalledTimes(3);
});
