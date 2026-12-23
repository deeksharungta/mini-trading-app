import type { Period } from '@mini-trading/shared';

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export const PERIOD_RANGES: Record<Period, { length: number; step: number }> = {
  '1D': { length: DAY, step: 5 * MINUTE },
  '1W': { length: 7 * DAY, step: HOUR },
  '1M': { length: 30 * DAY, step: 6 * HOUR },
  '1Y': { length: 365 * DAY, step: 3 * DAY },
  '5Y': { length: 5 * 365 * DAY, step: 14 * DAY },
};

export function periodTimes(period: Period, now: number) {
  const { length, step } = PERIOD_RANGES[period];
  // Points sit on fixed clock times, so a chart keeps the same points each time it loads.
  const first = Math.floor((now - length) / step) * step;
  const times: number[] = [];
  for (let time = first; time < now; time += step) times.push(time);
  times.push(now);
  return times;
}
