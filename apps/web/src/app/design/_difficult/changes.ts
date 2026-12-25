import type { Change } from '../changes';

export const DIFFICULT_CHANGES: Change[] = [
  {
    before: 'On the website, a $1,234,567.89 price ran under the star.',
    now: 'The longest price sets the space for every row.',
    why: 'The small charts also line up now, however long each price is.',
  },
  {
    before: 'A stock worth less than a cent showed as $0.00.',
    now: 'Prices under a dollar have four decimals.',
    why: '$0.00 is wrong, and it looks like the price never loaded.',
  },
  {
    before: 'On the website, a price that never moved had an empty chart.',
    now: 'It has a flat line with prices beside it.',
    why: 'The chart needs a highest and a lowest price, and here they were the same.',
  },
  {
    before: 'With large text, names were cut to one letter.',
    now: 'The small chart shrinks first, and hides if it has to.',
    why: 'The name and the price matter more than a small picture of the day.',
  },
  {
    before: 'With no stocks, the app said “No match” or “No stocks are all today”.',
    now: 'It says there are no stocks to show.',
    why: 'Those messages were written for a search and a filter, and nobody had used either.',
  },
];
