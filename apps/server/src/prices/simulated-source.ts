import type { Period, Quote } from '@mini-trading/shared';
import { CATALOG } from '../stocks/catalog';
import { PERIOD_STEPS, periodTimes } from './periods';
import { curveAt, seedFrom } from './price-curve';
import type { History, PriceSource, Quotes } from './price-source';

interface Start {
  time: number;
  prices: Map<string, number>;
}

// How many prices are looked at to find the high and low of each step.
const LOOKS = 2;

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
  private readonly startCurves = new Map<string, number>();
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
    const times = periodTimes(period, now);
    let open = this.priceAt(symbol, times[0]! - PERIOD_STEPS[period]);
    return times.map((time, index) => {
      const step = index ? time - times[index - 1]! : PERIOD_STEPS[period];
      const prices = Array.from({ length: LOOKS }, (_, look) =>
        this.priceAt(symbol, time - (step * look) / LOOKS),
      );
      const price = prices[0]!;
      const high = Math.max(open, ...prices);
      const low = Math.min(open, ...prices);
      const point = { time, price, open, high, low };
      open = price;
      return point;
    });
  }

  private priceAt(symbol: string, time: number) {
    const seed = seedFrom(symbol);
    const startCurve = this.startCurves.get(symbol) ?? curveAt(seed, this.start.time);
    this.startCurves.set(symbol, startCurve);
    const change = Math.exp(curveAt(seed, time) - startCurve);
    const startPrice = this.start.prices.get(symbol) ?? CATALOG_START.prices.get(symbol)!;
    return Math.round(startPrice * change * 100) / 100;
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
    const range = {
      chartPoint,
      previousClose: start.price,
      high: Math.max(...[...points, ...parts].map((range) => range.high)),
      low: Math.min(...[...points, ...parts].map((range) => range.low)),
      parts,
    };
    this.dayRanges.set(symbol, range);
    return range;
  }
}
