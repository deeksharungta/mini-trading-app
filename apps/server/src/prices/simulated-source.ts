import type { Period, Quote } from '@mini-trading/shared';
import { findStock } from '../stocks/catalog';
import { PERIOD_RANGES, periodTimes } from './periods';
import { curveAt, seedFrom } from './price-curve';
import type { History, PriceSource, Quotes } from './price-source';

// Each stock is at its catalog start price at this moment, and moves from there.
const START_TIME = Date.UTC(2026, 11, 23);

interface DayRange {
  chartPoint: number;
  previousClose: number;
  high: number;
  low: number;
}

export class SimulatedSource implements PriceSource {
  private readonly dayRanges = new Map<string, DayRange>();

  constructor(private readonly now: () => number = Date.now) {}

  getQuotes(symbols: readonly string[]): Quotes {
    const time = this.now();
    return { source: 'simulated', quotes: symbols.map((symbol) => this.quote(symbol, time)) };
  }

  async getHistory(symbol: string, period: Period): Promise<History> {
    return { source: 'simulated', points: this.points(symbol, period, this.now()) };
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
    const { startPrice } = findStock(symbol)!;
    const seed = seedFrom(symbol);
    const change = Math.exp(curveAt(seed, time) - curveAt(seed, START_TIME));
    return Math.round(startPrice * change * 100) / 100;
  }

  // Worked out once per 1D chart point. Until the next one it only widens, so a high never drops back.
  private dayRange(symbol: string, now: number): DayRange {
    const chartPoint = Math.floor(now / PERIOD_RANGES['1D'].step);
    const cached = this.dayRanges.get(symbol);
    if (cached?.chartPoint === chartPoint) return cached;
    const prices = this.points(symbol, '1D', now).map((point) => point.price);
    const range = {
      chartPoint,
      previousClose: prices[0]!,
      high: Math.max(...prices),
      low: Math.min(...prices),
    };
    this.dayRanges.set(symbol, range);
    return range;
  }
}
