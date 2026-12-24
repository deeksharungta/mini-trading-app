import type { Option } from '../picker';

export type Loader =
  | 'current'
  | 'squiggle'
  | 'beat'
  | 'draw'
  | 'shimmer'
  | 'dots'
  | 'bars'
  | 'scan'
  | 'tide'
  | 'ticker'
  | 'travel';

export const LOADERS: Option<Loader>[] = [
  { id: 'current', name: 'Pulse', about: 'Everything fades in and out together.' },
  {
    id: 'squiggle',
    name: 'Squiggle',
    about:
      'The squiggle from the error screen ripples. The rows breathe softly, one after another.',
  },
  {
    id: 'beat',
    name: 'Heartbeat',
    about: 'A beat runs along a flat line, and the rows pulse with it from top to bottom.',
  },
  {
    id: 'draw',
    name: 'Draw',
    about: 'The chart line draws itself, and each row grows from left to right.',
  },
  { id: 'shimmer', name: 'Shimmer', about: 'A band of light slides across everything.' },
  {
    id: 'dots',
    name: 'Dots',
    about: 'A wave of dots that joins up into the line. The rows bob in the same wave.',
  },
  {
    id: 'bars',
    name: 'Bars',
    about: 'Bars rise and fall, then become the line. The rows appear one by one.',
  },
  {
    id: 'scan',
    name: 'Scan',
    about: 'A green line scans the chart, and a green light moves down the rows.',
  },
  {
    id: 'tide',
    name: 'Tide',
    about: 'The chart fills like water, and each row fills from the bottom.',
  },
  {
    id: 'ticker',
    name: 'Ticker',
    about: 'A line keeps moving like a live price, and the rows change width like numbers.',
  },
  {
    id: 'travel',
    name: 'Travelling dot',
    about: 'A dot runs along a pale line, and a ring spins around each logo.',
  },
];

export const LIST_LOADERS = [
  { id: 'current', name: 'Pulse', about: 'Grey blocks that fade in and out together.' },
  { id: 'wave', name: 'Waves', about: 'Little squiggles ripple where the text goes.' },
  { id: 'beat', name: 'Heartbeat', about: 'A green beat runs across each row in turn.' },
  { id: 'outline', name: 'Outlines', about: 'Each row draws its own outline.' },
  { id: 'shimmer', name: 'Shimmer', about: 'One band of light crosses the whole list.' },
  { id: 'dots', name: 'Typing dots', about: 'Dots bob where the text goes.' },
  { id: 'deal', name: 'Dealt cards', about: 'Rows slide in from the right one by one.' },
  { id: 'scan', name: 'Scan', about: 'A green line moves up and down the list.' },
  { id: 'progress', name: 'Progress bars', about: 'Each row fills from left to right.' },
  { id: 'roll', name: 'Rolling list', about: 'The list keeps rolling upwards.' },
  { id: 'orbit', name: 'Orbit', about: 'Circles go round in the middle, with no rows.' },
] as const;

export type ListLoader = (typeof LIST_LOADERS)[number]['id'];
