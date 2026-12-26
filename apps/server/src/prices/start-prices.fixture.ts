import type { Quote } from '@mini-trading/shared';
import { vi } from 'vitest';
import { SYMBOLS } from '../stocks/catalog';
import { AvailableSource } from './available-source';
import { LiveFeed } from './live-feed';
import type { MarketData } from './market-data';

export const LAST_PRICE = 500;
const lastQuotes = SYMBOLS.map((symbol) => ({
  symbol,
  price: LAST_PRICE,
  previousClose: 490,
  high: 510,
  low: 480,
}));

interface StartOptions {
  isOpen?: boolean;
  error?: Error;
  quotes?: Quote[];
}

export async function startPrices({
  isOpen = true,
  error,
  quotes = lastQuotes,
}: StartOptions = {}) {
  const answer = (value: unknown) => vi.fn(async () => (error ? Promise.reject(error) : value));
  const closeStream = vi.fn();
  const followTrades = vi.fn<MarketData['followTrades']>(() => () => closeStream());
  const market = {
    isMarketOpen: answer(isOpen),
    getQuotes: answer(quotes),
    getHistories: answer({}),
    followTrades,
  };
  const log = vi.fn();
  const feed = new LiveFeed(market as MarketData, log);
  const onSwitch = vi.fn();
  const prices = new AvailableSource(feed, onSwitch);
  await feed.start();
  return {
    onSwitch,
    prices,
    market,
    log,
    followTrades,
    closeStream,
    stream: () => followTrades.mock.lastCall![0],
    source: () => prices.getQuotes(['AAPL']).source,
    price: () => prices.getQuotes(['AAPL']).quotes[0]!.price,
  };
}
