import cors from '@fastify/cors';
import Fastify from 'fastify';
import { registerHealthRoute } from './health';
import type { PriceSource } from './prices/price-source';
import { SimulatedSource } from './prices/simulated-source';
import { registerPriceSocket, type PriceSocketOptions } from './socket/price-socket';
import { registerStockRoutes } from './stocks/routes';

interface ServerOptions {
  logger?: boolean;
  prices?: PriceSource;
  socket?: PriceSocketOptions;
}

export function buildServer({
  logger = false,
  prices = new SimulatedSource(),
  socket,
}: ServerOptions = {}) {
  const server = Fastify({ logger });
  // Any website may read these prices: they are public and there are no accounts.
  server.register(cors);
  registerHealthRoute(server, prices);
  registerStockRoutes(server, prices);
  registerPriceSocket(server, prices, socket);
  return server;
}
