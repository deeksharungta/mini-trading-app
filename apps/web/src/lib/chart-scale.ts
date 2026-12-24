import type { HistoryPoint } from '@mini-trading/shared';
import { PRICE_EDGE, type PriceRange } from '@mini-trading/shared/client';
import type { LivelinePoint } from 'liveline';

// Liveline animates its window and height on its own clock, so a zoom could never match it exactly.
// It always gets the same window and height instead, and this turns times and prices into places on them.

// Liveline keeps this much of its window empty, after the live price.
export const CUT_OFF = 0.05;
// So long that the seconds that pass while the page is open don't move the line.
export const WINDOW = 1e9;
const LENGTH = WINDOW * (1 - CUT_OFF);
// Hidden in the part that Liveline fades out.
const LEFT_EDGE = 0.001;
// `priceRange` leaves this share of the height empty below the lowest price.
const LOWEST = PRICE_EDGE / (1 + 2 * PRICE_EDGE);

export interface ChartScale {
  now: number;
  end: number;
  seconds: number;
  range: PriceRange;
}

export const placeOfPrice = ({ range }: ChartScale, price: number) =>
  (price - range.min) / (range.max - range.min);

const placeOfTime = ({ now, end, seconds }: ChartScale, time: number) =>
  now - ((end - time) / 1000 / seconds) * LENGTH;

export const toPlaces = (scale: ChartScale, line: HistoryPoint[]): LivelinePoint[] =>
  line.map(({ time, price }) => ({
    time: placeOfTime(scale, time),
    value: placeOfPrice(scale, price),
  }));

// Liveline fits its height to the prices it can see. Two hidden ones keep it still during a zoom.
export function toFixedPlaces(scale: ChartScale, line: HistoryPoint[]): LivelinePoint[] {
  const time = scale.now - LENGTH * (1 - LEFT_EDGE);
  const shown = toPlaces(scale, line).filter((point) => point.time > time);
  const value = shown[0]?.value ?? 0;
  return [{ time, value: LOWEST }, { time, value: 1 - LOWEST }, { time, value }, ...shown];
}

export const priceAt = ({ range }: ChartScale, place: number) =>
  range.min + place * (range.max - range.min);

export const timeAt = ({ now, end, seconds }: ChartScale, place: number) =>
  end - ((now - place) / LENGTH) * seconds * 1000;
