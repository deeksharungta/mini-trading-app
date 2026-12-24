import type { Period } from '../../history';
import { windowSeconds } from './chart';

// 1D, 1W and the rest get about five or six labels each, which also fit on a phone.
const STEP_HOURS: Record<Period, number> = {
  '1D': 4,
  '1W': 24,
  '1M': 24 * 7,
  '1Y': 24 * 73,
  '5Y': 24 * 365,
};
// A label closer to an edge than this would be cut off.
const EDGE = 0.04;

export interface TimeLabel {
  time: number;
  // How far along the line it sits, from 0 to 1.
  position: number;
}

// Counts back from midnight, so days start at 00:00 and hours are round.
export function timeLabels(end: number, period: Period, cutOff: number): TimeLabel[] {
  const length = windowSeconds(period, cutOff) * (1 - cutOff) * 1000;
  const step = STEP_HOURS[period];
  const midnight = new Date(end);
  midnight.setHours(24, 0, 0, 0);
  const count = Math.ceil((length / 3_600_000 + 24) / step);
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(midnight);
    date.setHours(-index * step);
    return { time: date.getTime(), position: 1 - (end - date.getTime()) / length };
  })
    .filter(({ position }) => position > EDGE && position < 1 - EDGE)
    .reverse();
}
