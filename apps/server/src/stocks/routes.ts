import {
  PERIODS,
  periodSchema,
  type HistoryResponse,
  type StocksResponse,
} from '@mini-trading/shared';
import type { FastifyInstance } from 'fastify';
import type { PriceSource } from '../prices/price-source';
import { CATALOG, isKnownSymbol } from './catalog';

interface HistoryRoute {
  Params: { symbol: string };
  Querystring: { period?: unknown };
}

export function registerStockRoutes(server: FastifyInstance, prices: PriceSource) {
  server.get('/stocks', async (): Promise<StocksResponse> => {
    const { source, quotes } = prices.getQuotes(CATALOG.map((stock) => stock.symbol));
    const quoteBySymbol = new Map(quotes.map((quote) => [quote.symbol, quote]));
    const stocks = CATALOG.flatMap(({ symbol, name, exchange }) => {
      const quote = quoteBySymbol.get(symbol);
      return quote ? [{ ...quote, name, exchange }] : [];
    });
    return { source, stocks };
  });

  server.get<HistoryRoute>('/stocks/:symbol/history', async (request, reply) => {
    const { symbol } = request.params;
    if (!isKnownSymbol(symbol)) {
      return reply.code(404).send({ message: `Unknown stock: ${symbol}` });
    }
    const period = periodSchema.safeParse(request.query.period);
    if (!period.success) {
      return reply.code(400).send({ message: `Period must be one of ${PERIODS.join(', ')}` });
    }
    const history = await prices.getHistory(symbol, period.data);
    const response: HistoryResponse = { ...history, symbol, period: period.data };
    return response;
  });
}
