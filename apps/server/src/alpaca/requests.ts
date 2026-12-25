import type { Period, Quote } from '@mini-trading/shared';
import type { FollowOptions, Histories, MarketData } from '../prices/market-data';
import { periodStart } from '../prices/periods';
import { betaFrom } from './beta';
import { loadNews, newsSymbols } from './news';
import { isMarketHours } from './market-day';
import {
  allTradesSchema,
  barsSchema,
  clockSchema,
  quoteFrom,
  snapshotSchema,
  snapshotsSchema,
} from './schemas';
import { openTradeStream } from './trade-stream';

const STOCKS_URL = 'https://data.alpaca.markets/v2/stocks';
const CLOCK_URL = 'https://paper-api.alpaca.markets/v2/clock';
const NEWS_URL = 'https://data.alpaca.markets/v1beta1/news';
const DAY_MS = 24 * 60 * 60_000;
const NEWS_DAYS = 30;
// Long enough to include a market day after any holiday.
const VOLUME_DAYS = 7;
const BETA_DAYS = 5 * 365;
// A fund that follows the 500 largest US companies.
const MARKET = 'SPY';
// The free plan has trades from every exchange, but only once they are 15 minutes old.
const ALL_EXCHANGES_DELAY_MS = 16 * 60_000;
const TIMEOUT_MS = 10_000;
// Shorter than the apps wait, so one slow part can't hold back the rest of the answer.
const DETAILS_TIMEOUT_MS = 5_000;

const TIMEFRAMES: Record<Period, string> = {
  '1D': '5Min',
  '1W': '15Min',
  '1M': '30Min',
  '1Y': '1Day',
  '5Y': '1Week',
};

const isWholeDays = (period: Period) => /Day|Week|Month/.test(TIMEFRAMES[period]);

export interface AlpacaKeys {
  id: string;
  secret: string;
}

export class Alpaca implements MarketData {
  constructor(private readonly keys: AlpacaKeys) {}

  async isMarketOpen() {
    return clockSchema.parse(await this.get(CLOCK_URL)).is_open;
  }

  async getQuotes(symbols: string[]): Promise<Quote[]> {
    const query = new URLSearchParams({ symbols: symbols.join(), feed: 'iex' });
    const snapshots = snapshotsSchema.parse(await this.get(`${STOCKS_URL}/snapshots?${query}`));
    const quotes = symbols.flatMap((symbol) => {
      const snapshot = snapshotSchema.safeParse(snapshots[symbol]);
      return snapshot.success ? [quoteFrom(symbol, snapshot.data)] : [];
    });
    if (quotes.length === 0) throw new Error('Alpaca sent no prices');
    return quotes;
  }

  async getHistories(symbols: string[], period: Period): Promise<Histories> {
    const query = new URLSearchParams({
      symbols: symbols.join(),
      feed: 'iex',
      timeframe: TIMEFRAMES[period],
      start: new Date(periodStart(period, Date.now())).toISOString(),
      adjustment: 'split',
      limit: '10000',
    });
    const histories: Histories = {};
    let nextPage: string | null;
    // Alpaca can split a chart into several pages, even below the limit.
    do {
      const page = barsSchema.parse(await this.get(`${STOCKS_URL}/bars?${query}`));
      for (const [symbol, bars] of Object.entries(page.bars)) {
        // Alpaca's high and low leave out trades before and after market hours, so charts do too.
        const shown = isWholeDays(period) ? bars : bars.filter((bar) => isMarketHours(bar.t));
        const points = shown.map((bar) => ({
          time: bar.t.getTime(),
          price: bar.c,
          open: bar.o,
          high: bar.h,
          low: bar.l,
        }));
        (histories[symbol] ??= []).push(...points);
      }
      nextPage = page.next_page_token;
      if (nextPage) query.set('page_token', nextPage);
    } while (nextPage);
    return histories;
  }

  followTrades(options: FollowOptions) {
    return openTradeStream({ ...options, keys: this.keys });
  }

  async getNews(symbol: string) {
    // Without a start, Alpaca only sends today's news.
    const start = new Date(Date.now() - NEWS_DAYS * DAY_MS).toISOString();
    const query = new URLSearchParams({ symbols: newsSymbols(symbol), start, limit: '50' });
    return loadNews(symbol, (token) => {
      if (token) query.set('page_token', token);
      return this.get(`${NEWS_URL}?${query}`, DETAILS_TIMEOUT_MS);
    });
  }

  // The shares traded on the latest market day.
  async getVolume(symbol: string) {
    const bars = await this.getAllTrades([symbol], '1Day', VOLUME_DAYS);
    const latest = bars[symbol]?.at(-1);
    if (!latest) throw new Error(`Alpaca has no volume for ${symbol}`);
    return latest.v;
  }

  async getBeta(symbol: string) {
    const bars = await this.getAllTrades([symbol, MARKET], '1Month', BETA_DAYS);
    // This month isn't over yet.
    const [stock = [], market = []] = [symbol, MARKET].map((name) => bars[name]?.slice(0, -1));
    return betaFrom(stock, market);
  }

  private async getAllTrades(symbols: string[], timeframe: string, days: number) {
    const query = new URLSearchParams({
      symbols: symbols.join(),
      feed: 'sip',
      timeframe,
      start: new Date(Date.now() - days * DAY_MS).toISOString(),
      end: new Date(Date.now() - ALL_EXCHANGES_DELAY_MS).toISOString(),
      adjustment: 'split',
    });
    const answer = await this.get(`${STOCKS_URL}/bars?${query}`, DETAILS_TIMEOUT_MS);
    return allTradesSchema.parse(answer).bars;
  }

  private async get(url: string, timeoutMs = TIMEOUT_MS): Promise<unknown> {
    const response = await fetch(url, {
      headers: { 'APCA-API-KEY-ID': this.keys.id, 'APCA-API-SECRET-KEY': this.keys.secret },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!response.ok) throw new Error(`Alpaca answered with ${response.status}`);
    return response.json();
  }
}
