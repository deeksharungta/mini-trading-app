import type { HistoryPoint, Period, Quote } from '@mini-trading/shared';
import { findStock } from '../stocks/catalog';
import { PERIOD_STEPS, periodTimes } from './periods';
import { curveAt, seedFrom } from './price-curve';
import type { History, PriceSource, Quotes } from './price-source';

// Each stock is at its catalog start price at this moment, and moves from there.
const START_TIME = Date.UTC(2026, 11, 23);

interface DayRange {
  chartPoint: number;
  previousClose: number;
  high: HistoryPoint;
  low: HistoryPoint;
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
    if (price > day.high.price) day.high = { time, price };
    if (price < day.low.price) day.low = { time, price };
    const { previousClose, high, low } = day;
    return { symbol, price, previousClose, high: high.price, low: low.price };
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

  // Worked out once per 1D chart point. Prices in between can only widen it.
  private dayRange(symbol: string, now: number): DayRange {
    const chartPoint = Math.floor(now / PERIOD_STEPS['1D']);
    const cached = this.dayRanges.get(symbol);
    if (cached?.chartPoint === chartPoint) return cached;
    const points = this.points(symbol, '1D', now);
    const start = points[0]!;
    // The chart can miss a high or low between two of its points, so today's are kept.
    const seen = cached ? [cached.high, cached.low].filter(({ time }) => time >= start.time) : [];
    const byPrice = [...points, ...seen].sort((a, b) => a.price - b.price);
    const range = {
      chartPoint,
      previousClose: start.price,
      high: byPrice.at(-1)!,
      low: byPrice[0]!,
    };
    this.dayRanges.set(symbol, range);
    return range;
  }
}
