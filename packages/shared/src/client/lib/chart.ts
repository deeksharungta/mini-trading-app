import { PERIODS, type HistoryPoint, type Period } from '../../history';
import type { Quote } from '../../stocks';
import { valuesAt } from './chart-time';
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

// Today's change is measured from yesterday's close. Longer periods start at their first price.
export function periodChange(period: Period, quote: Quote, points: HistoryPoint[] = []) {
  const [first] = points;
  if (!first) return undefined;
  return changeBetween(period === '1D' ? quote.previousClose : first.price, quote.price);
}

export const chartSummary = (name: string, period: Period, change: Change, price: number) =>
  `${name} chart, ${PERIOD_INFO[period].label}: ${change.direction} ${formatPercent(change.percent)}, now ${formatPrice(price)}`;

// How long a zoom takes in both apps. Faster than this, 1D to 5Y looks like a jump.
export const ZOOM_TIME = 900;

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

const pricesAt = (times: number[], line: HistoryPoint[]) =>
  valuesAt(
    times,
    line.map(({ time }) => time),
    line.map(({ price }) => price),
  );
