import type { Quote } from '@mini-trading/shared';
import { vi } from 'vitest';
import type { AlpacaRequests } from '../alpaca/requests';
import { openTradeStream } from '../alpaca/trade-stream';
import { SYMBOLS } from '../stocks/catalog';
import { AvailableSource } from './available-source';
import { LiveFeed } from './live-feed';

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
  const alpaca = { isMarketOpen: answer(isOpen), getQuotes: answer(quotes) };
  const closeStream = vi.fn();
  const openStream = vi.mocked(openTradeStream).mockReset();
  openStream.mockImplementation(() => () => closeStream());
  const log = vi.fn();
  const feed = new LiveFeed({ id: '', secret: '' }, log, alpaca as unknown as AlpacaRequests);
  const prices = new AvailableSource(feed);
  await feed.start();
  return {
    prices,
    alpaca,
    log,
    openStream,
    closeStream,
    stream: () => openStream.mock.lastCall![0],
    source: () => prices.getQuotes(['AAPL']).source,
    price: () => prices.getQuotes(['AAPL']).quotes[0]!.price,
  };
}
