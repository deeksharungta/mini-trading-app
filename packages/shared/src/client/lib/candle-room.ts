import { candleRange, withLivePrice, type PeriodCandles } from './candles';
import type { ChartPoint } from './chart-time';
import { priceLabels, priceRange, type PriceRange } from './price-labels';

// How much further candles reach than their line, as a share of the line's height.
export interface CandleRoom {
  above: number;
  below: number;
}

export function roomFor(line: PriceRange, candles: PriceRange): CandleRoom {
  const size = line.max - line.min;
  return { above: (candles.max - line.max) / size, below: (line.min - candles.min) / size };
}

export function mixRooms(from: CandleRoom, to: CandleRoom, progress: number): CandleRoom {
  return {
    above: from.above + (to.above - from.above) * progress,
    below: from.below + (to.below - from.below) * progress,
  };
}

// The line has this height too, so nothing moves when it turns into candles.
export function withRoom({ min, max }: PriceRange, room: CandleRoom): PriceRange {
  'worklet';
  const size = max - min;
  return { min: min - room.below * size, max: max + room.above * size };
}

// The candles are taller than the line, because they also show each high and low.
const candlePrices = (candles: PeriodCandles, livePrice: number): PriceRange =>
  candleRange(withLivePrice(candles, livePrice));

// How much more height the candles need than their line.
export const candleRoom = (
  candles: PeriodCandles,
  line: ChartPoint[],
  seconds: number,
  livePrice: number,
) => roomFor(priceRange(line, livePrice, seconds), candlePrices(candles, livePrice));

export const chartPriceLabels = (candles: PeriodCandles, livePrice: number) =>
  priceLabels(candlePrices(candles, livePrice), livePrice);
