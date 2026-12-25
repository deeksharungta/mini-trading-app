import type { Company } from '../../companies';
import type { Metrics, Volume } from '../../details';
import type { Quote } from '../../stocks';
import { formatLarge, formatNumber, formatPercent, formatPrice } from './format';
import type { LowAndHigh } from './performance';

export interface Fact {
  label: string;
  // Missing while it loads, or when it doesn't exist.
  value?: string;
  isWord?: boolean;
}

interface KeyNumbers {
  quote: Quote;
  exchange: string;
  open?: number;
  pastYear?: LowAndHigh;
  volume?: Volume;
  beta?: number;
  metrics?: Metrics;
}

export const keyNumbers = (numbers: KeyNumbers): Fact[] => {
  const { quote, exchange, open, pastYear, volume, beta, metrics } = numbers;
  return [
    { label: 'Previous close', value: formatPrice(quote.previousClose) },
    { label: 'Open', value: open ? formatPrice(open) : undefined },
    { label: "Today's high", value: formatPrice(quote.high) },
    { label: 'Year high', value: pastYear && formatPrice(pastYear.high) },
    { label: "Today's low", value: formatPrice(quote.low) },
    { label: 'Year low', value: pastYear && formatPrice(pastYear.low) },
    ...(volume ? volumeFacts(volume) : []),
    ...(metrics ? metricFacts(metrics) : []),
    ...(beta === undefined ? [] : [{ label: 'Beta', value: formatNumber(beta, 2) }]),
    { label: 'Exchange', value: exchange, isWord: true },
  ];
};

const volumeFacts = ({ latest, average }: Volume): Fact[] => [
  { label: 'Volume', value: formatLarge(latest) },
  { label: 'Average volume', value: formatLarge(average) },
];

const show = (value: number | undefined, format: (value: number) => string) =>
  value === undefined ? '–' : format(value);

const metricFacts = (metrics: Metrics): Fact[] => [
  { label: 'Market cap', value: show(metrics.marketCap, (cap) => `$${formatLarge(cap)}`) },
  { label: 'P/E ratio', value: show(metrics.peRatio, (ratio) => formatNumber(ratio, 2)) },
  { label: 'Earnings per share', value: show(metrics.earningsPerShare, formatEarnings) },
  { label: 'Dividend yield', value: show(metrics.dividendYield, formatPercent) },
];

// A company that loses money has negative earnings.
const formatEarnings = (value: number) =>
  `${value < 0 ? '−' : ''}$${formatNumber(Math.abs(value), 2)}`;

export const companyFacts = ({ industry, headquarters, founded }: Company): Fact[] => [
  { label: 'Industry', value: industry, isWord: true },
  { label: 'Headquarters', value: headquarters, isWord: true },
  { label: 'Founded', value: founded, isWord: true },
];
