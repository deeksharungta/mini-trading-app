import type { HistoryPoint, Period } from '../../history';
import type { Quote } from '../../stocks';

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

export const formatTime = (time: number, format: TimeFormat) =>
  new Date(time).toLocaleString('en-GB', format);

// Today's change is measured from yesterday's close. Longer periods start at their first price.
export const startPrice = (period: Period, quote: Quote, points: HistoryPoint[]) =>
  (period === '1D' ? undefined : points[0]?.price) ?? quote.previousClose;

// Joins the loaded periods into one line, so the chart can zoom from one period to another.
// Goes from the shortest period to the longest, so recent prices keep the most detail.
export function joinHistories(histories: HistoryPoint[][]) {
  let line: HistoryPoint[] = [];
  for (const points of histories) {
    const start = line[0]?.time ?? Infinity;
    line = [...points.filter((point) => point.time < start), ...line];
  }
  return line;
}
