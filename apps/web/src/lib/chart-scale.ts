import type { HistoryPoint } from '@mini-trading/shared';
import { formatNumber, type PriceRange } from '@mini-trading/shared/client';
import type { LivelinePoint } from 'liveline';

// Liveline animates its window and height on its own clock, so a zoom could never match it exactly.
// It always gets the same window and height instead, and this turns times and prices into places on them.

// The space around the line, in pixels.
export const PADDING = { top: 24, right: 88, bottom: 28, left: 12 };
// Room for the price labels, which grows with prices of $100,000 and up.
export const labelRoom = (price: number) =>
  PADDING.right + Math.max(0, formatNumber(price).length - 9) * 7;
// Without its own label, Liveline keeps this much of its window empty after the live price.
export const CUT_OFF = 0.015;
// So long that the seconds that pass while the page is open don't move the line.
export const WINDOW = 1e9;
const LENGTH = WINDOW * (1 - CUT_OFF);
// Hidden in the part that Liveline fades out.
const LEFT_EDGE = 0.0001;
// Liveline's `exaggerate` option adds this much room above and below the prices it can see.
const ROOM = 0.01;
const LOWEST = ROOM / (1 + 2 * ROOM);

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

// Liveline fits its height to the prices it can see. Two hidden ones keep it still.
export function toPlaces(scale: ChartScale, line: HistoryPoint[]): LivelinePoint[] {
  const time = scale.now - LENGTH * (1 - LEFT_EDGE);
  const shown = line
    .map((point) => ({
      time: placeOfTime(scale, point.time),
      value: placeOfPrice(scale, point.price),
    }))
    .filter((point) => point.time > time);
  const value = shown[0]?.value ?? 0;
  return [{ time, value: LOWEST }, { time, value: 1 - LOWEST }, { time, value }, ...shown];
}

export const priceAt = ({ range }: ChartScale, place: number) =>
  range.min + place * (range.max - range.min);

export const timeAt = ({ now, end, seconds }: ChartScale, place: number) =>
  end - ((now - place) / LENGTH) * seconds * 1000;
