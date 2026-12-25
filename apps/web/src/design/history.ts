import type { Change } from './changes';

export const CHART_CHANGES: Change[] = [
  {
    before: 'Only a line.',
    now: 'A line or candles, and one turns into the other.',
    why: 'Candles also show the open, high, low and close of each step. The price labels stay where they are, so the two are easy to compare.',
  },
  {
    before: 'Candles faded or slid in for a new period.',
    now: 'Small candles stretch and join into the bigger ones.',
    why: 'Fading flashed, and looked like two charts. This way a day still looks like part of its week.',
  },
  {
    before: 'The chart changed height between line and candles.',
    now: 'Both have the same height and labels.',
    why: 'Only the line and the candles change, so it is clear that the prices are the same.',
  },
  {
    before: 'The candle button had a grey background.',
    now: 'Only the icon, spaced like one more period.',
    why: 'The background made it look selected. The icon shows the chart you will get.',
  },
  {
    before: 'The brand’s dark green, and a dull red.',
    now: 'A brighter green and red.',
    why: 'A chart is mostly thin lines, and dark colours looked nearly black on them. Buttons still use the dark green.',
  },
  {
    before: 'A new line was drawn for every period.',
    now: 'The chart zooms in or out.',
    why: 'All five periods are joined into one line, and each one shows a part of it. Longer periods use fewer points, so the line stays thin, and it changes bit by bit during the zoom.',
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
