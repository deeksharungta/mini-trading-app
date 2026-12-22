import { DEFAULT_SERVER_PORT } from '@mini-trading/shared';
import { buildServer } from './server';

const port = Number(process.env.PORT ?? DEFAULT_SERVER_PORT);
const server = buildServer({ logger: true });

// 0.0.0.0 lets a phone on the same Wi-Fi reach the server.
await server.listen({ port, host: '0.0.0.0' });
