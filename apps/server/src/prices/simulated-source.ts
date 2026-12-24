import type { Period, Quote } from '@mini-trading/shared';
import { CATALOG } from '../stocks/catalog';
import { PERIOD_STEPS, periodTimes } from './periods';
import { curveAt, seedFrom } from './price-curve';
import type { History, PriceSource, Quotes } from './price-source';

interface Start {
  time: number;
  prices: Map<string, number>;
}

const CATALOG_START: Start = {
  time: Date.UTC(2026, 11, 23),
  prices: new Map(CATALOG.map((stock) => [stock.symbol, stock.startPrice])),
};

interface Range {
  high: number;
  low: number;
}

interface DayRange extends Range {
  chartPoint: number;
  previousClose: number;
  // The chart can miss a high or low between two of its points, so each five minutes are kept too.
  parts: (Range & { start: number })[];
}

export class SimulatedSource implements PriceSource {
  private readonly dayRanges = new Map<string, DayRange>();

  // Each stock is at its start price at the start time, and moves from there.
  constructor(
    private readonly now: () => number = Date.now,
    private readonly start: Start = CATALOG_START,
  ) {}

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
    for (const range of [day, day.parts.at(-1)!]) {
      range.high = Math.max(range.high, price);
      range.low = Math.min(range.low, price);
    }
    const { previousClose, high, low } = day;
    return { symbol, price, previousClose, high, low };
  }

  private points(symbol: string, period: Period, now: number) {
    return periodTimes(period, now).map((time) => ({ time, price: this.priceAt(symbol, time) }));
  }

  private priceAt(symbol: string, time: number) {
    const seed = seedFrom(symbol);
    const change = Math.exp(curveAt(seed, time) - curveAt(seed, this.start.time));
    return Math.round(this.start.prices.get(symbol)! * change * 100) / 100;
  }

  // Worked out once per 1D chart point. Prices in between can only widen it.
  private dayRange(symbol: string, now: number): DayRange {
    const chartPoint = Math.floor(now / PERIOD_STEPS['1D']);
    const cached = this.dayRanges.get(symbol);
    if (cached?.chartPoint === chartPoint) return cached;
    const points = this.points(symbol, '1D', now);
    const start = points[0]!;
    const { price } = points.at(-1)!;
    const parts = (cached?.parts ?? []).filter((part) => part.start >= start.time);
    parts.push({ start: now, high: price, low: price });
    const prices = points.map((point) => point.price);
    const range = {
      chartPoint,
      previousClose: start.price,
      high: Math.max(...prices, ...parts.map((part) => part.high)),
      low: Math.min(...prices, ...parts.map((part) => part.low)),
      parts,
    };
    this.dayRanges.set(symbol, range);
    return range;
  }
}
