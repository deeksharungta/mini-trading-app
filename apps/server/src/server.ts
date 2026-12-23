import cors from '@fastify/cors';
import Fastify, { type FastifyServerOptions } from 'fastify';
import type { PriceSource } from './prices/price-source';
import { SimulatedSource } from './prices/simulated-source';
import { registerPriceSocket, type PriceSocketOptions } from './socket/price-socket';
import { registerStockRoutes } from './stocks/routes';

interface ServerOptions extends FastifyServerOptions {
  prices?: PriceSource;
  socket?: PriceSocketOptions;
}

export function buildServer({
  prices = new SimulatedSource(),
  socket,
  ...options
}: ServerOptions = {}) {
  const server = Fastify(options);
  // Any website may read these prices: they are public and there are no accounts.
  server.register(cors);
  server.get('/health', async () => ({ status: 'ok' }));
  registerStockRoutes(server, prices);
  registerPriceSocket(server, prices, socket);
  return server;
}
