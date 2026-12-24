import type { Period } from '@mini-trading/shared';
import type { Source } from '../source-link';

export type Look =
  'pill' | 'pass' | 'card' | 'line' | 'wash' | 'solid' | 'outline' | 'quiet' | 'text' | 'name';
export type Speed = (typeof SPEEDS)[number]['id'];
export type Place = (typeof PLACES)[number]['id'];

interface LookInfo {
  id: Look;
  name: string;
  about: string;
  source?: Source;
}

// Mobbin shows these five apps' stock screens next to each other.
const MOBBIN = 'https://mobbin.com/explore/screens/19d59a87-58c4-4c4a-84e9-f6e1c8552510';

export const LOOKS: LookInfo[] = [
  {
    id: 'solid',
    name: 'All one colour',
    about:
      'Every period takes the chart’s colour, and the chosen one is filled. A soft grey bar holds them together.',
    source: { app: 'Stake', url: MOBBIN },
  },
  { id: 'pill', name: 'Pill', about: 'A dark pill slides to the period you press.' },
  {
    id: 'pass',
    name: 'Colour pass',
    about: 'The same pill, but letters turn white exactly where it is.',
    source: { app: 'Emil Kowalski', url: 'https://emilkowal.ski/ui/the-magic-of-clip-path' },
  },
  {
    id: 'line',
    name: 'Underline',
    about: 'No background. Spaced letters, and a short line in the chart’s colour.',
    source: { app: 'Robinhood', url: 'https://robinhood.com/us/en/stocks/AAPL/' },
  },
  {
    id: 'wash',
    name: 'Pale pill',
    about: 'No box. A pale pill and its letters take the chart’s colour.',
    source: {
      app: 'Coinbase',
      url: 'https://cds.coinbase.com/components/charts/PeriodSelector/',
    },
  },
  {
    id: 'card',
    name: 'White pill',
    about: 'A white pill inside a rounded grey bar.',
    source: { app: 'N26', url: MOBBIN },
  },
  {
    id: 'outline',
    name: 'Tinted box',
    about: 'A pale box with a thin edge, both in the chart’s colour.',
    source: { app: 'Public', url: MOBBIN },
  },
  {
    id: 'quiet',
    name: 'Grey box',
    about: 'Plain grey, so the chart is the only thing with colour.',
    source: { app: 'TradingView', url: MOBBIN },
  },
  {
    id: 'text',
    name: 'Only text',
    about: 'Nothing slides. The chosen period just changes colour.',
    source: { app: 'Finimize', url: MOBBIN },
  },
  { id: 'name', name: 'Full name', about: 'The chosen one opens up to say “1 year”.' },
];

export const SPEEDS = [
  { id: 'quick', name: 'Quick' },
  { id: 'normal', name: 'Normal' },
  { id: 'smooth', name: 'Smooth' },
  { id: 'chart', name: 'With the chart' },
  { id: 'bouncy', name: 'Bouncy' },
] as const;

export const PLACES = [
  { id: 'middle', name: 'Below, middle' },
  { id: 'left', name: 'Below, left' },
  { id: 'wide', name: 'Below, full width' },
  { id: 'above', name: 'Above the chart' },
  { id: 'price', name: 'Next to the price' },
] as const;

export const FULL_NAMES: Record<Period, string> = {
  '1D': '1 day',
  '1W': '1 week',
  '1M': '1 month',
  '1Y': '1 year',
  '5Y': '5 years',
};
