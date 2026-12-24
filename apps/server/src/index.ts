import { DEFAULT_SERVER_PORT } from '@mini-trading/shared';
import { AvailableSource } from './prices/available-source';
import { LiveFeed } from './prices/live-feed';
import { buildServer } from './server';

const port = Number(process.env.PORT ?? DEFAULT_SERVER_PORT);
const id = process.env.ALPACA_API_KEY;
const secret = process.env.ALPACA_API_SECRET;
const feed = id && secret ? new LiveFeed({ id, secret }, console.warn) : undefined;
await feed?.start();
const server = buildServer({ logger: true, prices: feed && new AvailableSource(feed) });

// 0.0.0.0 lets a phone on the same Wi-Fi reach the server.
await server.listen({ port, host: '0.0.0.0' });
