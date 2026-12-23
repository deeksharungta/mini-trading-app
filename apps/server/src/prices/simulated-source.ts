import type { Period, Quote } from '@mini-trading/shared';
import { CATALOG } from '../stocks/catalog';
import { PERIOD_RANGES, periodTimes } from './periods';
import { curveAt, seedFrom } from './price-curve';
import type { History, PriceSource, Quotes } from './price-source';

const START_TIME = Date.UTC(2026, 11, 23);

interface DayRange {
  bucket: number;
  previousClose: number;
  high: number;
  low: number;
}

export class SimulatedSource implements PriceSource {
  private readonly startPrices = new Map(CATALOG.map((s) => [s.symbol, s.startPrice]));
  private readonly dayRanges = new Map<string, DayRange>();

  constructor(private readonly now: () => number = Date.now) {}

  getQuotes(symbols: readonly string[]): Quotes {
    const time = this.now();
    return { source: 'simulated', quotes: symbols.map((symbol) => this.quote(symbol, time)) };
  }

  async getHistory(symbol: string, period: Period): Promise<History> {
    const now = this.now();
    const points = this.points(symbol, period, now);
    return { source: 'live', points };
  }

  private quote(symbol: string, time: number): Quote {
    const price = this.priceAt(symbol, time);
    const day = this.dayRange(symbol, time);
    day.high = Math.max(day.high, price);
    day.low = Math.min(day.low, price);
    return { symbol, price, previousClose: day.previousClose, high: day.high, low: day.low };
  }

  private points(symbol: string, period: Period, now: number) {
    return periodTimes(period, now).map((time) => ({ time, price: this.priceAt(symbol, time) }));
  }

  private priceAt(symbol: string, time: number) {
    const startPrice = this.startPrices.get(symbol);
    if (startPrice === undefined) throw new Error(`Unknown symbol: ${symbol}`);
    const seed = seedFrom(symbol);
    const change = Math.exp(curveAt(seed, time) - curveAt(seed, START_TIME));
    return Math.round(startPrice * change * 100) / 100;
  }

  private dayRange(symbol: string, now: number): DayRange {
    const bucket = Math.floor(now / PERIOD_RANGES['1D'].step);
    const cached = this.dayRanges.get(symbol);
    if (cached?.bucket === bucket) {
      return cached;
    }
    const prices = this.points(symbol, '1D', now).map((point) => point.price);
    const range = {
      bucket,
      previousClose: this.priceAt(symbol, periodTimes('1D', now)[0] ?? now),
      high: Math.max(...prices),
      low: Math.min(...prices),
    };
    this.dayRanges.set(symbol, range);
    return range;
  }
}
