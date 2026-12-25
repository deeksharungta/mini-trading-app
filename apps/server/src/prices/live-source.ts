import type { HistoryPoint, Period, Quote } from '@mini-trading/shared';
import { isToday } from '../alpaca/market-day';
import type { AlpacaRequests, Histories } from '../alpaca/requests';
import { remember } from '../remember';
import { SYMBOLS } from '../stocks/catalog';
import { PERIOD_STEPS } from './periods';
import type { History, PriceSource, Quotes } from './price-source';

const HISTORY_MAX_AGE_MS = 60_000;

const singlePrice = (time: number, price: number): HistoryPoint => ({
  time,
  price,
  open: price,
  high: price,
  low: price,
});

export class LiveSource implements PriceSource {
  lastTradeAt?: Date;
  private readonly quotes = new Map<string, Quote>();
  private readonly loadHistories: (period: Period) => Promise<Histories>;

  constructor(private readonly alpaca: AlpacaRequests) {
    // One call loads all 20 stocks, and everyone who opens a chart in the same minute shares it.
    this.loadHistories = remember(
      (period: Period) => alpaca.getHistories(SYMBOLS, period),
      HISTORY_MAX_AGE_MS,
    );
  }

  // Returns the stocks that Alpaca has no price for. They keep their last one, if they had one.
  async loadQuotes() {
    const quotes = await this.alpaca.getQuotes(SYMBOLS);
    for (const quote of quotes) this.quotes.set(quote.symbol, quote);
    return SYMBOLS.filter((symbol) => !quotes.some((quote) => quote.symbol === symbol));
  }

  addTrade(symbol: string, price: number) {
    const quote = this.quotes.get(symbol);
    if (!quote) return;
    this.lastTradeAt = new Date();
    const high = Math.max(quote.high, price);
    const low = Math.min(quote.low, price);
    this.quotes.set(symbol, { ...quote, price, high, low });
  }

  // Undefined until prices have loaded once.
  lastPrices() {
    if (this.quotes.size === 0) return undefined;
    const prices = new Map([...this.quotes].map(([symbol, { price }]) => [symbol, price]));
    return { time: Date.now(), prices };
  }

  getQuotes(symbols: readonly string[]): Quotes {
    return { source: 'live', quotes: symbols.flatMap((symbol) => this.quotes.get(symbol) ?? []) };
  }

  async getHistory(symbol: string, period: Period): Promise<History> {
    const points = (await this.loadHistories(period))[symbol] ?? [];
    const quote = this.quotes.get(symbol);
    if (!quote) throw new Error(`No real price for ${symbol}`);
    const { price, previousClose } = quote;
    const line: HistoryPoint[] = [...points, singlePrice(Date.now(), price)];
    // After a weekend the last 24 hours start empty, so 1D starts from the last close.
    // One step before the first price, so no time falls on the weekend.
    const first = line[0]!.time;
    if (period === '1D' && isToday(first)) {
      line.unshift(singlePrice(first - PERIOD_STEPS[period], previousClose));
    }
    return { source: 'live', points: line };
  }
}
