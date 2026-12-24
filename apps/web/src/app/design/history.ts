import type { Change } from './changes';

export const CHART_CHANGES: Change[] = [
  {
    before: 'A new line was drawn for every period.',
    now: 'The chart zooms in or out.',
    why: 'All five periods are joined into one line, and each one shows a part of it. The line keeps its shape, so a month looks like the day seen from further away.',
  },
  {
    before: 'Labels slid and overlapped during a zoom.',
    now: 'Old labels fade out and new ones fade in.',
    why: 'The chart library can’t fade its labels, so the app draws its own, and fewer of them.',
  },
  {
    before: 'Grid lines, a “Previous close” line and dollar signs.',
    now: 'Only the line, the live price and plain numbers.',
    why: 'The previous close is already next to the price, and the rest was noise.',
  },
];
