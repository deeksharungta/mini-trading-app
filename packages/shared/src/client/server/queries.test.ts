import { onlineManager, QueryObserver } from '@tanstack/react-query';
import { afterEach, beforeEach, expect, onTestFinished, test, vi } from 'vitest';
import { createQueryClient, historiesQuery, historyQuery } from './queries';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  onlineManager.setOnline(true);
});

test('tries a failed request once more, and again when the internet returns', async () => {
  const queryClient = createQueryClient();
  queryClient.mount();
  const load = vi.fn().mockRejectedValue(new Error('No connection'));
  const observer = new QueryObserver(queryClient, { queryKey: ['stocks'], queryFn: load });
  onTestFinished(observer.subscribe(() => {}));
  onTestFinished(() => queryClient.unmount());

  await vi.advanceTimersByTimeAsync(60_000);
  expect(load).toHaveBeenCalledTimes(2);
  expect(observer.getCurrentResult().isError).toBe(true);

  onlineManager.setOnline(false);
  onlineManager.setOnline(true);
  await vi.advanceTimersByTimeAsync(0);
  expect(load).toHaveBeenCalledTimes(3);
});

test('shows an error while offline instead of waiting', async () => {
  onlineManager.setOnline(false);
  const load = vi.fn().mockRejectedValue(new Error('No connection'));
  const request = createQueryClient().fetchQuery({ queryKey: ['stocks'], queryFn: load });
  const failure = expect(request).rejects.toThrow('No connection');
  await vi.advanceTimersByTimeAsync(60_000);
  await failure;
});

test('never shows a saved simulated chart as a live one', () => {
  const queryClient = createQueryClient();
  const keyFor = (source: 'live' | 'simulated') =>
    historyQuery('http://server.test', source, 'AAPL', '1D').queryKey;
  const points = [{ time: 1, price: 230, open: 229, high: 231, low: 228 }];
  queryClient.setQueryData(keyFor('simulated'), {
    source: 'simulated',
    symbol: 'AAPL',
    period: '1D',
    points,
  });
  expect(queryClient.getQueryData(keyFor('simulated'))).toMatchObject({ points });
  expect(queryClient.getQueryData(keyFor('live'))).toBeUndefined();
});

test('one request loads every row, and the chart of each stock', async () => {
  const points = [{ time: 1, price: 230, open: 229, high: 231, low: 228 }];
  const answer = { source: 'live', period: '1D', histories: { AAPL: points, MSFT: points } };
  const load = vi.fn(async (_url: string) => Response.json(answer));
  vi.stubGlobal('fetch', load);
  const queryClient = createQueryClient();
  const rows = historiesQuery('http://server.test', 'live', '1D');
  await Promise.all([queryClient.fetchQuery(rows), queryClient.fetchQuery(rows)]);
  await queryClient.fetchQuery(historyQuery('http://server.test', 'live', 'MSFT', '1D'));
  expect(load.mock.calls.map(([url]) => url)).toEqual([
    'http://server.test/stocks/history?period=1D',
  ]);
});
