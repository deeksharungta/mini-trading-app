import { expect, test, vi } from 'vitest';
import { buildServer } from './server';
import { startTestServer } from './socket/price-socket.fixture';

test('GET /health says which prices are running and when the last real trade was', async () => {
  const lastTradeAt = new Date('2026-12-23T15:00:00Z');
  const prices = {
    lastTradeAt,
    getQuotes: () => ({ source: 'live' as const, quotes: [] }),
    getHistory: vi.fn(),
  };
  const response = await buildServer({ prices }).inject('/health');

  expect(response.statusCode).toBe(200);
  expect(response.json()).toEqual({
    status: 'ok',
    prices: 'live',
    lastTradeAt: '2026-12-23T15:00:00.000Z',
    connections: 0,
  });
});

test('without an Alpaca key, prices are simulated and there is no last trade', async () => {
  const response = await buildServer().inject('/health');

  expect(response.json()).toMatchObject({ prices: 'simulated', lastTradeAt: null });
});

test('counts the apps that are connected', async () => {
  const { connect, health } = await startTestServer();
  const { socket } = await connect();
  await connect();
  expect((await health()).connections).toBe(2);

  socket.close();
  await vi.waitFor(async () => expect((await health()).connections).toBe(1));
});

test('reports its own errors, but not bad requests', async () => {
  const onError = vi.fn();
  const problem = new Error('No prices');
  const prices = {
    getQuotes: () => {
      throw problem;
    },
    getHistory: vi.fn(),
  };
  const server = buildServer({ prices, onError });
  await server.inject('/stocks/AAPL/history?period=2D');
  expect(onError).not.toHaveBeenCalled();
  await server.inject('/stocks');
  expect(onError.mock.calls).toEqual([[problem]]);
});
