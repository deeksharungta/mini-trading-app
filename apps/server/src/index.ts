import { DEFAULT_SERVER_PORT } from '@mini-trading/shared';
import { AlpacaRequests } from './alpaca/requests';
import { finnhubMetrics } from './finnhub/metrics';
import { AvailableSource } from './prices/available-source';
import { LiveFeed } from './prices/live-feed';
import { buildServer } from './server';
import { detailsFrom } from './stocks/details';
import { addPictures } from './stocks/news-pictures';

const port = Number(process.env.PORT ?? DEFAULT_SERVER_PORT);
const id = process.env.ALPACA_API_KEY;
const secret = process.env.ALPACA_API_SECRET;
const keys = id && secret ? { id, secret } : undefined;
const alpaca = keys && new AlpacaRequests(keys);
const finnhubKey = process.env.FINNHUB_API_KEY;
const feed = keys && new LiveFeed(keys, console.warn, alpaca);
await feed?.start();
const server = buildServer({
  logger: true,
  prices: feed && new AvailableSource(feed),
  loadDetails: detailsFrom({
    getNews: alpaca && (async (symbol) => addPictures(await alpaca.getNews(symbol))),
    getVolume: alpaca && ((symbol) => alpaca.getVolume(symbol)),
    getMetrics: finnhubKey ? finnhubMetrics(finnhubKey) : undefined,
    log: console.warn,
  }),
});

// 0.0.0.0 lets a phone on the same Wi-Fi reach the server.
await server.listen({ port, host: '0.0.0.0' });
