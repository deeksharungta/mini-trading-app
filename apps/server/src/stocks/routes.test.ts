import { historyResponseSchema, PERIODS, stocksResponseSchema } from '@mini-trading/shared';
import { afterAll, describe, expect, test } from 'vitest';
import { buildServer } from '../server';

const server = buildServer();
afterAll(() => server.close());

describe('stock routes', () => {
  test('GET /stocks returns 20 stocks and says where prices come from', async () => {
    const response = await server.inject('/stocks');
    const body = stocksResponseSchema.parse(response.json());

    expect(body.source).toBe('simulated');
    expect(new Set(body.stocks.map((stock) => stock.symbol)).size).toBe(20);
  });

  test.each(PERIODS)('returns %s history', async (period) => {
    const response = await server.inject(`/stocks/AAPL/history?period=${period}`);
    const body = historyResponseSchema.parse(response.json());

    expect(body).toMatchObject({ symbol: 'AAPL', period });
  });

  test('returns 404 for an unknown stock', async () => {
    const response = await server.inject('/stocks/NOPE/history?period=1D');

    expect(response.statusCode).toBe(404);
    expect(response.json()).toEqual({ message: 'Unknown stock: NOPE' });
  });

  test.each(['', '?period=2D', '?period=1D&period=1W'])(
    'returns 400 for a bad period: "%s"',
    async (query) => {
      const response = await server.inject(`/stocks/AAPL/history${query}`);
      expect(response.statusCode).toBe(400);
    },
  );

  test('lets a website on another address read prices', async () => {
    const headers = { origin: 'https://example.com' };
    const response = await server.inject({ url: '/stocks', headers });
    expect(response.headers['access-control-allow-origin']).toBe('*');
  });
});
