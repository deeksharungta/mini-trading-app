import cors from '@fastify/cors';
import Fastify, { type FastifyInstance } from 'fastify';
import type { PriceSource } from './prices/price-source';
import { SimulatedSource } from './prices/simulated-source';
import { registerPriceSocket, type PriceSocketOptions } from './socket/price-socket';
import { detailsFrom, type LoadDetails } from './stocks/details';
import { registerStockRoutes } from './stocks/routes';

interface ServerOptions {
  logger?: boolean;
  prices?: PriceSource;
  loadDetails?: LoadDetails;
  socket?: PriceSocketOptions;
}

export function buildServer({
  logger = false,
  prices = new SimulatedSource(),
  loadDetails = detailsFrom(),
  socket,
}: ServerOptions = {}) {
  // Railway passes requests on, and says there which address was asked for.
  const server = Fastify({ logger, trustProxy: true });
  // Any website may read these prices: they are public and there are no accounts.
  server.register(cors);
  registerHealthRoute(server, prices);
  registerStockRoutes(server, prices, loadDetails);
  registerPriceSocket(server, prices, socket);
  return server;
}

// Simulated prices are normal when the market is closed, so the status stays ok.
function registerHealthRoute(server: FastifyInstance, prices: PriceSource) {
  server.get('/health', async () => ({
    status: 'ok',
    prices: prices.getQuotes([]).source,
    lastTradeAt: prices.lastTradeAt ?? null,
    connections: server.websocketServer.clients.size,
  }));
}
