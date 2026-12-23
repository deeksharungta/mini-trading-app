import cors from '@fastify/cors';
import Fastify, { type FastifyServerOptions } from 'fastify';
import type { PriceSource } from './prices/price-source';
import { SimulatedSource } from './prices/simulated-source';
import { registerStockRoutes } from './stocks/routes';

interface ServerOptions extends FastifyServerOptions {
  prices?: PriceSource;
}

export function buildServer({ prices = new SimulatedSource(), ...options }: ServerOptions = {}) {
  const server = Fastify(options);
  // Any website may read these prices: they are public and there are no accounts.
  server.register(cors);
  server.get('/health', async () => ({ status: 'ok' }));
  registerStockRoutes(server, prices);
  return server;
}
