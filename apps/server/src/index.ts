import { DEFAULT_SERVER_PORT } from '@mini-trading/shared';
import { Alpaca } from './alpaca/requests';
import { finnhubMetrics } from './finnhub/metrics';
import { startMonitoring } from './monitoring';
import { AvailableSource } from './prices/available-source';
import { LiveFeed } from './prices/live-feed';
import { buildServer } from './server';
import { detailsFrom } from './stocks/details';

const port = Number(process.env.PORT ?? DEFAULT_SERVER_PORT);
const id = process.env.ALPACA_API_KEY;
const secret = process.env.ALPACA_API_SECRET;
const keys = id && secret ? { id, secret } : undefined;
const alpaca = keys && new Alpaca(keys);
const finnhubKey = process.env.FINNHUB_API_KEY;
const monitoring = process.env.POSTHOG_KEY ? startMonitoring(process.env.POSTHOG_KEY) : undefined;
const feed = alpaca && new LiveFeed(alpaca, console.warn);
await feed?.start();
const loadDetails = detailsFrom({
  getVolume: alpaca && ((symbol) => alpaca.getVolume(symbol)),
  getBeta: alpaca && ((symbol) => alpaca.getBeta(symbol)),
  getMetrics: finnhubKey ? finnhubMetrics(finnhubKey) : undefined,
  log: console.warn,
});
const server = buildServer({
  logger: true,
  prices: feed && new AvailableSource(feed, monitoring?.onSwitch),
  loadDetails,
  onError: monitoring?.onError,
});

// 0.0.0.0 lets a phone on the same Wi-Fi reach the server.
await server.listen({ port, host: '0.0.0.0' });
