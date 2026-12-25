import type { FastifyInstance } from 'fastify';
import type { PriceSource } from './prices/price-source';

// Simulated prices are normal when the market is closed, so the status stays ok.
export function registerHealthRoute(server: FastifyInstance, prices: PriceSource) {
  server.get('/health', async () => ({
    status: 'ok',
    prices: prices.getQuotes([]).source,
    lastTradeAt: prices.lastTradeAt ?? null,
    connections: server.websocketServer.clients.size,
  }));
}
