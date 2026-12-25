import type { HistoryPoint, Period, Quote, Volume } from '@mini-trading/shared';
import { periodStart } from '../prices/periods';
import { betaFrom } from './beta';
import { newsFrom, newsSymbols } from './news';
import { isMarketHours } from './market-day';
import { quoteFrom } from './quote';
import { barsSchema, clockSchema, snapshotsSchema, allTradesSchema } from './schemas';

const STOCKS_URL = 'https://data.alpaca.markets/v2/stocks';
const CLOCK_URL = 'https://paper-api.alpaca.markets/v2/clock';
const NEWS_URL = 'https://data.alpaca.markets/v1beta1/news';
const DAY_MS = 24 * 60 * 60_000;
const NEWS_DAYS = 30;
const VOLUME_DAYS = 30;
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

const isWholeDays = (period: Period) => period === '1Y' || period === '5Y';

export interface AlpacaKeys {
  id: string;
  secret: string;
}

export type Histories = Record<string, HistoryPoint[]>;

export class AlpacaRequests {
  constructor(private readonly keys: AlpacaKeys) {}

  async isMarketOpen() {
    return clockSchema.parse(await this.get(CLOCK_URL)).is_open;
  }

  async getQuotes(symbols: string[]): Promise<Quote[]> {
    const query = new URLSearchParams({ symbols: symbols.join(), feed: 'iex' });
    const snapshots = snapshotsSchema.parse(await this.get(`${STOCKS_URL}/snapshots?${query}`));
    return symbols.map((symbol) => {
      const snapshot = snapshots[symbol];
      if (!snapshot) throw new Error(`Alpaca has no price for ${symbol}`);
      return quoteFrom(symbol, snapshot);
    });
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

  async getNews(symbol: string) {
    // Without a start, Alpaca only sends today's news.
    const start = new Date(Date.now() - NEWS_DAYS * DAY_MS).toISOString();
    const query = new URLSearchParams({ symbols: newsSymbols(symbol), start, limit: '50' });
    return newsFrom(symbol, await this.get(`${NEWS_URL}?${query}`, DETAILS_TIMEOUT_MS));
  }

  async getVolume(symbol: string): Promise<Volume> {
    const { [symbol]: days = [] } = await this.getAllTrades([symbol], '1Day', VOLUME_DAYS);
    const latest = days.at(-1);
    if (!latest || days.length === 1) throw new Error(`Alpaca has no volume for ${symbol}`);
    // The latest day may not be over yet, so it would pull the average down.
    const fullDays = days.slice(0, -1);
    const total = fullDays.reduce((sum, { v }) => sum + v, 0);
    return { latest: latest.v, average: total / fullDays.length };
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
