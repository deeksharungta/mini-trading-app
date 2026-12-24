import { PERIOD_DAYS, PERIODS, type HistoryPoint, type Period } from '../../history';
import type { Quote } from '../../stocks';
import { changeBetween, formatPercent, formatPrice, type Change } from './format';

type TimeFormat = Intl.DateTimeFormatOptions;

const TIME: TimeFormat = { hour: '2-digit', minute: '2-digit' };
const DAY: TimeFormat = { day: 'numeric', month: 'short' };
const FULL_DATE: TimeFormat = { ...DAY, year: 'numeric' };

export const PERIOD_INFO: Record<
  Period,
  { label: string; axisTime: TimeFormat; pointTime: TimeFormat }
> = {
  '1D': { label: 'today', axisTime: TIME, pointTime: TIME },
  '1W': {
    label: 'past week',
    axisTime: { weekday: 'short' },
    pointTime: { weekday: 'short', ...TIME },
  },
  '1M': { label: 'past month', axisTime: DAY, pointTime: { ...DAY, ...TIME } },
  '1Y': { label: 'past year', axisTime: DAY, pointTime: FULL_DATE },
  '5Y': {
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
  const days = PERIOD_DAYS[period];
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

// How long a zoom takes in both apps, the same as Liveline's own.
export const ZOOM_TIME = 750;

export interface ShownPeriod {
  period: Period;
  // The time labels keep the old period's format until they have faded out.
  labelPeriod: Period;
  isZooming: boolean;
}

// The last period stays on screen until the new one has loaded and any zoom has finished.
export function showPeriod(
  shown: ShownPeriod,
  period: Period,
  histories: (HistoryPoint[] | undefined)[],
): ShownPeriod {
  const hasLoaded = (option: Period) => !!histories[PERIODS.indexOf(option)];
  if (shown.isZooming || shown.period === period || !hasLoaded(period)) return shown;
  // If the old period never loaded, there is nothing to zoom from.
  if (!hasLoaded(shown.period)) return { period, labelPeriod: period, isZooming: false };
  return { ...shown, period, isZooming: true };
}

// Starts with the shortest period, so recent prices keep the most detail.
function joinHistories(histories: HistoryPoint[][]) {
  let line: HistoryPoint[] = [];
  for (const points of histories) {
    const start = line[0]?.time ?? Infinity;
    line = [...points.filter((point) => point.time < start), ...line];
  }
  return line;
}

// Each period's line has its own points, then those of the longer periods before it.
export const periodLines = (histories: HistoryPoint[][]) =>
  histories.map((_, index) => joinHistories(histories.slice(index)));

export interface ZoomPoint {
  time: number;
  from: number;
  to: number;
}

// Puts both lines on the same times, so a zoom can turn one into the other bit by bit.
export function pairLines(from: HistoryPoint[], to: HistoryPoint[]): ZoomPoint[] {
  const times = [...new Set([...from, ...to].map(({ time }) => time))].sort((a, b) => a - b);
  const fromPrices = pricesAt(times, from);
  const toPrices = pricesAt(times, to);
  return times.map((time, index) => ({
    time,
    from: fromPrices[index]!,
    to: toPrices[index]!,
  }));
}

// Expects both the times and the line from oldest to newest.
function pricesAt(times: number[], line: HistoryPoint[]) {
  let next = 0;
  return times.map((time) => {
    while (next < line.length - 1 && line[next]!.time < time) next += 1;
    const after = line[next]!;
    const before = line[next - 1];
    if (!before || time >= after.time) return after.price;
    const share = (time - before.time) / (after.time - before.time);
    return before.price + (after.price - before.price) * share;
  });
}
