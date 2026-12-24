import type { Period } from '../../history';
import type { PeriodLine } from './chart-time';

const HOUR = 3_600_000;
// Each period gets about five or six labels, which also fit on a phone.
const STEP_HOURS: Record<Period, number> = {
  '1D': 4,
  '1W': 24,
  '1M': 24 * 7,
  '1Y': 24 * 73,
  '5Y': 24 * 365,
};
// With real prices, a day is only as long as the market is open.
const SHORT_DAY = 12 * HOUR;
// A label closer to an edge than this would be cut off.
const EDGE = 0.04;
// Labels closer than this would touch.
const CLOSE = 0.1;

export interface TimeLabel {
  time: number;
  // How far along the line it sits, from 0 to 1.
  position: number;
}

// Counts back from midnight, so days start at 00:00 and hours are round.
export function timeLabels({ line, seconds }: PeriodLine, period: Period): TimeLabel[] {
  const end = line.at(-1)!;
  const length = seconds * 1000;
  const shown = line.filter(({ time }) => time >= end.time - length);
  const step = period === '1D' && length < SHORT_DAY ? 1 : STEP_HOURS[period];
  const midnight = new Date(end.realTime);
  midnight.setHours(24, 0, 0, 0);

  const labels: TimeLabel[] = [];
  const count = Math.ceil((midnight.getTime() - shown[0]!.realTime) / HOUR / step);
  for (let index = 1; index <= count; index += 1) {
    const date = new Date(midnight);
    date.setHours(-index * step);
    // If the market was closed then, the label goes to the next price.
    const point = shown.find(({ realTime }) => realTime >= date.getTime());
    if (!point) continue;
    const position = 1 - (end.time - point.time) / length;
    const latest = labels[0] ? labels[0].position - CLOSE : 1 - EDGE;
    if (position > EDGE && position < latest) {
      // 5Y has one price a week, which could be in the next month.
      const time = period === '5Y' ? date.getTime() : point.realTime;
      labels.unshift({ time, position });
    }
  }
  return labels;
}
