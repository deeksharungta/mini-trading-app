import {
  PERIODS,
  periodSchema,
  type HistoriesResponse,
  type HistoryResponse,
  type StocksResponse,
} from '@mini-trading/shared';
import type { FastifyInstance, FastifyReply } from 'fastify';
import type { PriceSource } from '../prices/price-source';
import { findStock, SYMBOLS } from './catalog';
import type { LoadDetails } from './details';
import { findSavedPicture } from './picture-store';

interface StockRoute {
  Params: { symbol: string };
}

interface HistoriesRoute {
  Querystring: { period?: unknown };
}

type HistoryRoute = StockRoute & HistoriesRoute;

export function registerStockRoutes(
  server: FastifyInstance,
  prices: PriceSource,
  loadDetails: LoadDetails,
) {
  server.get('/stocks', async (): Promise<StocksResponse> => {
    const { source, quotes } = prices.getQuotes(SYMBOLS);
    const stocks = quotes.map((quote) => {
      const { name, exchange } = findStock(quote.symbol)!;
      return { ...quote, name, exchange };
    });
    return { source, stocks };
  });

  // Every stock in one answer, so a list doesn't need a request for each row.
  server.get<HistoriesRoute>('/stocks/history', async (request, reply) => {
    const period = periodSchema.safeParse(request.query.period);
    if (!period.success) return badPeriod(reply);
    const { source, quotes } = prices.getQuotes(SYMBOLS);
    const histories = await Promise.all(
      quotes.map(async ({ symbol }) => {
        const { points } = await prices.getHistory(symbol, period.data);
        return [symbol, points] as const;
      }),
    );
    return {
      source,
      period: period.data,
      histories: Object.fromEntries(histories),
    } satisfies HistoriesResponse;
  });

  server.get<HistoryRoute>('/stocks/:symbol/history', async (request, reply) => {
    const { symbol } = request.params;
    if (!findStock(symbol)) return unknownStock(reply, symbol);
    const period = periodSchema.safeParse(request.query.period);
    if (!period.success) return badPeriod(reply);
    const history = await prices.getHistory(symbol, period.data);
    return { ...history, symbol, period: period.data } satisfies HistoryResponse;
  });

  server.get<StockRoute>('/stocks/:symbol/details', async (request, reply) => {
    const { symbol } = request.params;
    if (!findStock(symbol)) return unknownStock(reply, symbol);
    const details = await loadDetails(symbol);
    const news = details.news.map((item) => ({
      ...item,
      image: item.image && `${request.protocol}://${request.host}${item.image}`,
    }));
    return { ...details, news };
  });

  server.get<{ Params: { id: string } }>('/news-pictures/:id', async (request, reply) => {
    const picture = findSavedPicture(request.params.id);
    if (!picture) return reply.code(404).send({ message: 'Unknown picture' });
    return reply.type('image/webp').header('Cache-Control', 'public, max-age=86400').send(picture);
  });
}

const unknownStock = (reply: FastifyReply, symbol: string) =>
  reply.code(404).send({ message: `Unknown stock: ${symbol}` });

const badPeriod = (reply: FastifyReply) =>
  reply.code(400).send({ message: `Period must be one of ${PERIODS.join(', ')}` });
