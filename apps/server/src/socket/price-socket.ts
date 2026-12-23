import websocket from '@fastify/websocket';
import type { FastifyInstance } from 'fastify';
import type { PriceSource } from '../prices/price-source';
import { PriceClient } from './price-client';

const MAX_MESSAGE_BYTES = 4 * 1024;

export interface PriceSocketOptions {
  updateMs?: number;
  pingMs?: number;
}

export function registerPriceSocket(
  server: FastifyInstance,
  prices: PriceSource,
  { updateMs = 1000, pingMs = 30_000 }: PriceSocketOptions = {},
) {
  server.register(websocket, { options: { maxPayload: MAX_MESSAGE_BYTES } });
  // A nested register runs after the plugin above has loaded, which the socket route needs.
  server.register(async (scope) => {
    scope.get('/prices', { websocket: true }, (socket) => {
      const client = new PriceClient(socket, prices);
      const timers = [
        setInterval(() => client.sendChanges(), updateMs),
        setInterval(() => client.checkAlive(), pingMs),
      ];
      socket.on('close', () => timers.forEach(clearInterval));
    });
  });
}
