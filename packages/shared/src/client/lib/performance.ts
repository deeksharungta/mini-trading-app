import type { HistoryPoint, Period } from '../../history';
import type { Quote, Stock } from '../../stocks';
import { PERIOD_INFO, periodChange } from './chart';
import { changeBetween, formatPercent, formatPrice, type Change } from './format';

export interface LowAndHigh {
  low: number;
  high: number;
}

// Today's change comes with the price, so it doesn't wait for a chart to load.
export const changeOver = (period: Period, quote: Quote, points?: HistoryPoint[]) =>
  period === '1D'
    ? changeBetween(quote.previousClose, quote.price)
    : periodChange(period, quote, points);

export function biggestMoves(stocks: Stock[], quoteOf: (stock: Stock) => Quote) {
  const moveOf = (stock: Stock) => Math.abs(changeOver('1D', quoteOf(stock))!.percent);
  return [...stocks].sort((a, b) => moveOf(b) - moveOf(a));
}

// Says nothing until every change is known, because a wrong count is worse than none.
export function risingSummary(changes: (Change | undefined)[], period: Period) {
  if (!changes.length || changes.includes(undefined)) return undefined;
  const when = period === '1D' ? 'today' : `in the ${PERIOD_INFO[period].label}`;
  const rising = changes.filter((change) => change?.direction === 'up').length;
  if (changes.length === 1) return `Your stock ${rising ? 'is' : "isn't"} up ${when}`;
  if (rising === changes.length) return `All of your stocks are up ${when}`;
  if (rising === 0) return `None of your stocks are up ${when}`;
  return `${rising} of your ${changes.length} stocks ${rising === 1 ? 'is' : 'are'} up ${when}`;
}

interface PeriodChange {
  period: Period;
  change?: Change;
  isPending: boolean;
}

// Square roots keep a small change visible next to a five-year one.
const sizeOf = (change?: Change) => Math.sqrt(Math.abs(change?.percent ?? 0));

export function performanceBars(changes: PeriodChange[]) {
  const largest = Math.max(...changes.map(({ change }) => sizeOf(change)));
  return changes.map(({ period, change, isPending }) => {
    const { label } = PERIOD_INFO[period];
    const missing = isPending ? 'loading' : 'not available';
    return {
      period,
      change,
      isPending,
      label: label[0]!.toUpperCase() + label.slice(1),
      text: change ? `${change.direction} ${formatPercent(change.percent)}` : missing,
      share: sizeOf(change) / largest || 0,
    };
  });
}

export const keyNumbers = (quote: Quote, exchange: string, pastYear?: LowAndHigh) => [
  { label: 'Previous close', value: formatPrice(quote.previousClose) },
  { label: 'Exchange', value: exchange, isWord: true },
  { label: "Today's high", value: formatPrice(quote.high) },
  { label: 'Year high', value: pastYear && formatPrice(pastYear.high) },
  { label: "Today's low", value: formatPrice(quote.low) },
  { label: 'Year low', value: pastYear && formatPrice(pastYear.low) },
];

// The year's history can be a day old, so today's low and high count too.
export function yearRange(points: HistoryPoint[] | undefined, quote: Quote) {
  if (!points?.length) return undefined;
  const prices = points.map(({ price }) => price);
  return { low: Math.min(...prices, quote.low), high: Math.max(...prices, quote.high) };
}
