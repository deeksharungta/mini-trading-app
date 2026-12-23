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
  const clients = new Set<PriceClient>();
  let timers: NodeJS.Timeout[] = [];

  function sendChanges() {
    try {
      clients.forEach((client) => client.sendChanges());
    } catch (error) {
      server.log.error({ error }, 'Could not send prices');
    }
  }

  function start() {
    timers = [
      setInterval(sendChanges, updateMs),
      setInterval(() => clients.forEach((client) => client.checkAlive()), pingMs),
    ];
  }

  function stop() {
    timers.forEach(clearInterval);
    timers = [];
  }

  server.register(websocket, { options: { maxPayload: MAX_MESSAGE_BYTES } });
  server.register(async (scope) => {
    scope.get('/prices', { websocket: true }, (socket) => {
      const client = new PriceClient(socket, prices);
      clients.add(client);
      if (clients.size === 1) start();
      socket.on('error', (error) => server.log.warn({ error }, 'Price socket error'));
      socket.on('close', () => {
        clients.delete(client);
        if (clients.size === 0) stop();
      });
    });
  });
  server.addHook('onClose', async () => stop());
}
