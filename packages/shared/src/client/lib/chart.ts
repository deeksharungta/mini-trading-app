import type { HistoryPoint, Period } from '../../history';
import type { Quote } from '../../stocks';
import { changeBetween, formatPercent, formatPrice, type Change } from './format';

type TimeFormat = Intl.DateTimeFormatOptions;

const TIME: TimeFormat = { hour: '2-digit', minute: '2-digit' };
const DAY: TimeFormat = { day: 'numeric', month: 'short' };
const FULL_DATE: TimeFormat = { ...DAY, year: 'numeric' };

export const PERIOD_INFO: Record<
  Period,
  { days: number; label: string; axisTime: TimeFormat; pointTime: TimeFormat }
> = {
  '1D': { days: 1, label: 'today', axisTime: TIME, pointTime: TIME },
  '1W': {
    days: 7,
    label: 'past week',
    axisTime: { weekday: 'short' },
    pointTime: { weekday: 'short', ...TIME },
  },
  '1M': { days: 30, label: 'past month', axisTime: DAY, pointTime: { ...DAY, ...TIME } },
  '1Y': { days: 365, label: 'past year', axisTime: DAY, pointTime: FULL_DATE },
  '5Y': {
    days: 1825,
    label: 'past 5 years',
    axisTime: { month: 'short', year: 'numeric' },
    pointTime: FULL_DATE,
  },
};

// The mobile chart calls this on the UI thread, which needs the 'worklet' line.
export function formatTime(time: number, format: TimeFormat) {
  'worklet';
  return new Date(time).toLocaleString('en-GB', format);
}

// Both charts cut off their oldest prices. Making 1D or 1W longer would break their time labels.
export function windowSeconds(period: Period, cutOff: number) {
  const { days } = PERIOD_INFO[period];
  return (days * 86_400) / (days > 7 ? 1 - cutOff : 1);
}

// Today's change is measured from yesterday's close. Longer periods start at their first price.
export function periodChange(period: Period, quote: Quote, points: HistoryPoint[] = []) {
  const [first] = points;
  if (!first) return undefined;
  return changeBetween(period === '1D' ? quote.previousClose : first.price, quote.price);
}

export const chartSummary = (name: string, period: Period, change: Change, price: number) =>
  `${name} chart, ${PERIOD_INFO[period].label}: ${change.direction} ${formatPercent(change.percent)}, now ${formatPrice(price)}`;

// Starts with the shortest period, so recent prices keep the most detail.
export function joinHistories(histories: HistoryPoint[][]) {
  let line: HistoryPoint[] = [];
  for (const points of histories) {
    const start = line[0]?.time ?? Infinity;
    line = [...points.filter((point) => point.time < start), ...line];
  }
  return line;
}
