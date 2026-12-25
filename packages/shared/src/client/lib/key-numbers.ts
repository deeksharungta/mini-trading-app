import type { Company } from '../../companies';
import type { Metrics } from '../../details';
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
  open?: number;
  pastYear?: LowAndHigh;
  volume?: number;
  beta?: number;
  metrics?: Metrics;
}

// The numbers most trading apps show, in rows of two.
export const keyNumbers = (numbers: KeyNumbers): Fact[] => {
  const { quote, open, pastYear, volume, beta, metrics } = numbers;
  return [
    { label: "Today's high", value: formatPrice(quote.high) },
    { label: 'Year high', value: pastYear && formatPrice(pastYear.high) },
    { label: "Today's low", value: formatPrice(quote.low) },
    { label: 'Year low', value: pastYear && formatPrice(pastYear.low) },
    { label: 'Open', value: open ? formatPrice(open) : undefined },
    ...(volume === undefined ? [] : [{ label: 'Volume', value: formatLarge(volume) }]),
    ...(metrics ? metricFacts(metrics) : []),
    ...(beta === undefined ? [] : [{ label: 'Beta', value: formatNumber(beta, 2) }]),
  ];
};

const show = (value: number | undefined, format: (value: number) => string) =>
  value === undefined ? '–' : format(value);

const metricFacts = (metrics: Metrics): Fact[] => [
  { label: 'Market cap', value: show(metrics.marketCap, (cap) => `$${formatLarge(cap)}`) },
  { label: 'P/E ratio', value: show(metrics.peRatio, (ratio) => formatNumber(ratio, 2)) },
  { label: 'Dividend yield', value: show(metrics.dividendYield, formatPercent) },
];

export const companyFacts = ({ industry, headquarters, founded }: Company): Fact[] => [
  { label: 'Industry', value: industry, isWord: true },
  { label: 'Headquarters', value: headquarters, isWord: true },
  { label: 'Founded', value: founded, isWord: true },
];
