import {
  detailsResponseSchema,
  historiesResponseSchema,
  historyResponseSchema,
  stocksResponseSchema,
} from '@mini-trading/shared';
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

  test('returns the history for a stock and period', async () => {
    const response = await server.inject('/stocks/AAPL/history?period=1W');
    const body = historyResponseSchema.parse(response.json());

    expect(body).toMatchObject({ symbol: 'AAPL', period: '1W', source: 'simulated' });
  });

  test('returns the history of every stock at once', async () => {
    const response = await server.inject('/stocks/history?period=1D');
    const { source, histories } = historiesResponseSchema.parse(response.json());
    const one = historyResponseSchema.parse(
      (await server.inject('/stocks/AAPL/history?period=1D')).json(),
    );

    expect(source).toBe('simulated');
    expect(Object.keys(histories)).toHaveLength(20);
    expect(histories.AAPL).toHaveLength(one.points.length);
  });

  test('says there is no news and no metrics when there are no keys', async () => {
    const response = await server.inject('/stocks/AAPL/details');
    expect(detailsResponseSchema.parse(response.json())).toEqual({ symbol: 'AAPL', news: [] });
  });

  test("sends a picture's full address, with the one the visitor used", async () => {
    const item = {
      id: 1,
      headline: 'Hello',
      source: 'news.test',
      url: 'https://news.test',
      time: 1,
    };
    const news = [{ ...item, image: '/news-pictures/1' }, item];
    const loadDetails = async (symbol: string) => ({ symbol, news });
    const headers = { host: 'prices.test', 'x-forwarded-proto': 'https' };
    const response = await buildServer({ loadDetails }).inject({
      url: '/stocks/AAPL/details',
      headers,
    });
    const body = detailsResponseSchema.parse(response.json());
    expect(body.news.map(({ image }) => image)).toEqual([
      'https://prices.test/news-pictures/1',
      undefined,
    ]);
  });

  test.each(['history?period=1D', 'details'])(
    'returns 404 for an unknown stock: %s',
    async (path) => {
      const response = await server.inject(`/stocks/NOPE/${path}`);

      expect(response.statusCode).toBe(404);
      expect(response.json()).toEqual({ message: 'Unknown stock: NOPE' });
    },
  );

  test.each(['', '?period=2D', '?period=1D&period=1W'])(
    'returns 400 for a bad period: "%s"',
    async (query) => {
      for (const path of ['/stocks/AAPL/history', '/stocks/history']) {
        const response = await server.inject(`${path}${query}`);
        expect(response.statusCode).toBe(400);
      }
    },
  );

  test('lets a website on another address read prices', async () => {
    const headers = { origin: 'https://example.com' };
    const response = await server.inject({ url: '/stocks', headers });
    expect(response.headers['access-control-allow-origin']).toBe('*');
  });
});
