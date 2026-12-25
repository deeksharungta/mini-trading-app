import { DEFAULT_SERVER_PORT } from '@mini-trading/shared';
import { AlpacaRequests } from './alpaca/requests';
import { finnhubMetrics } from './finnhub/metrics';
import { AvailableSource } from './prices/available-source';
import { LiveFeed } from './prices/live-feed';
import { buildServer } from './server';
import { SYMBOLS } from './stocks/catalog';
import { detailsFrom } from './stocks/details';
import { addPictures } from './stocks/news-pictures';

// A minute longer than news is kept, so each round loads it again.
const DETAILS_REFRESH_MS = 31 * 60_000;

const port = Number(process.env.PORT ?? DEFAULT_SERVER_PORT);
const id = process.env.ALPACA_API_KEY;
const secret = process.env.ALPACA_API_SECRET;
const keys = id && secret ? { id, secret } : undefined;
const alpaca = keys && new AlpacaRequests(keys);
const finnhubKey = process.env.FINNHUB_API_KEY;
const feed = keys && new LiveFeed(keys, console.warn, alpaca);
await feed?.start();
const loadDetails = detailsFrom({
  getNews: alpaca && (async (symbol) => addPictures(await alpaca.getNews(symbol))),
  getVolume: alpaca && ((symbol) => alpaca.getVolume(symbol)),
  getBeta: alpaca && ((symbol) => alpaca.getBeta(symbol)),
  getMetrics: finnhubKey ? finnhubMetrics(finnhubKey) : undefined,
  log: console.warn,
});
const server = buildServer({
  logger: true,
  prices: feed && new AvailableSource(feed),
  loadDetails,
});

// 0.0.0.0 lets a phone on the same Wi-Fi reach the server.
await server.listen({ port, host: '0.0.0.0' });

// Finding pictures takes a few seconds, so it happens before anyone opens a stock.
async function prepareDetails() {
  for (const symbol of SYMBOLS) await loadDetails(symbol);
}
void prepareDetails();
setInterval(() => void prepareDetails(), DETAILS_REFRESH_MS);
