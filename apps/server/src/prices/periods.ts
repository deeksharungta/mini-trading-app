import { PERIOD_DAYS, type Period } from '@mini-trading/shared';

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

// The time between two points on each chart, the same as in Alpaca's history.
export const PERIOD_STEPS: Record<Period, number> = {
  '1D': 5 * MINUTE,
  '1W': 15 * MINUTE,
  '1M': HOUR,
  '1Y': DAY,
  '5Y': 7 * DAY,
};

export const periodStart = (period: Period, now: number) => now - PERIOD_DAYS[period] * DAY;

export function periodTimes(period: Period, now: number) {
  const step = PERIOD_STEPS[period];
  // Points sit on fixed clock times, so a chart keeps the same points each time it loads.
  const first = Math.floor(periodStart(period, now) / step) * step;
  const times: number[] = [];
  for (let time = first; time < now; time += step) times.push(time);
  times.push(now);
  return times;
}
