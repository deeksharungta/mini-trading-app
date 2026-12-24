import type { Period } from '@mini-trading/shared';

export type Look = (typeof LOOKS)[number]['id'];
export type Speed = (typeof SPEEDS)[number]['id'];
export type Place = (typeof PLACES)[number]['id'];

export const LOOKS = [
  { id: 'pill', name: 'Pill', about: 'A dark pill slides to the period you press.' },
  { id: 'pass', name: 'Colour pass', about: 'Letters turn white exactly where the pill is.' },
  { id: 'trail', name: 'Trail', about: 'A paler pill follows behind and catches up.' },
  {
    id: 'card',
    name: 'White card',
    about: 'A raised white card slides, like the tabs on an iPhone.',
  },
  { id: 'line', name: 'Underline', about: 'No background. A line slides under the period.' },
  { id: 'ring', name: 'Outline', about: 'A thin ring slides, so the text stays dark.' },
  { id: 'dot', name: 'Dot', about: 'Only text, with a small dot moving below it.' },
  { id: 'fade', name: 'Fade', about: 'Nothing slides. One pill fades out as the next fades in.' },
  { id: 'grow', name: 'Grow', about: 'The new pill grows from the middle.' },
  {
    id: 'fill',
    name: 'Fill up',
    about: 'Each period is its own button, and colour rises from below.',
  },
  { id: 'name', name: 'Full name', about: 'The chosen one opens up to say “1 year”.' },
  { id: 'tall', name: 'Lift', about: 'The chosen one rises a little, and the rest stay down.' },
] as const;

export const SPEEDS = [
  { id: 'quick', name: 'Quick' },
  { id: 'now', name: 'Normal' },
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
