import cors from '@fastify/cors';
import Fastify, { type FastifyInstance } from 'fastify';
import type { PriceSource } from './prices/price-source';
import { SimulatedSource } from './prices/simulated-source';
import { registerPriceSocket, type PriceSocketOptions } from './socket/price-socket';
import { detailsFrom, type LoadDetails } from './stocks/details';
import { limitRequests } from './stocks/request-limit';
import { registerStockRoutes } from './stocks/routes';

interface ServerOptions {
  logger?: boolean;
  prices?: PriceSource;
  loadDetails?: LoadDetails;
  socket?: PriceSocketOptions;
  onError?: (error: Error) => void;
}

export function buildServer({
  logger = false,
  prices = new SimulatedSource(),
  loadDetails = detailsFrom(),
  socket,
  onError,
}: ServerOptions = {}) {
  const server = Fastify({ logger });
  // Any website may read these prices: they are public and there are no accounts.
  server.register(cors);
  // An error with a status below 500 is a bad request, not a problem here.
  server.addHook('onError', async (_request, _reply, error) => {
    if ((error.statusCode ?? 500) >= 500) onError?.(error);
  });
  registerHealthRoute(server, prices);
  // The limit only covers routes added after it, so they are registered together.
  server.register(async (routes) => {
    await limitRequests(routes);
    registerStockRoutes(routes, prices, loadDetails);
  });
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
