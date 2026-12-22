import Fastify, { type FastifyServerOptions } from 'fastify';

export function buildServer(options: FastifyServerOptions = {}) {
  const server = Fastify(options);
  server.get('/health', async () => ({ status: 'ok' }));
  return server;
}
