import type { ReactNode } from 'react';
import { LostDot } from '@/components/shared/not-found';
import { TapTheStar } from '@/components/stock-list/empty-watchlist';
import { HeadShake } from '@/components/stock-list/no-matches';
import { WaitingRows } from '@/components/stock-list/waiting-rows';
import type { Option } from '../picker';
import { MissingLogo, StarredRow, UnfinishedCard } from './earlier-pictures';
import { NumberLine, OffTheEdge, Torn } from './missing-pictures';
import { LastPrice, Squiggle, Trying } from './offline-pictures';
import { TurnedCards } from './search-pictures';
import { Coin, Falling, OneByOne } from './watchlist-pictures';

export interface EmptyOption extends Option<string> {
  picture: ReactNode;
}

export interface EmptyScreen {
  name: string;
  title: string;
  text: string;
  button: string;
  options: EmptyOption[];
}

const option = (id: string, name: string, about: string, picture: ReactNode): EmptyOption => ({
  id,
  name,
  about,
  picture,
});

export const EMPTY_SCREENS: EmptyScreen[] = [
  {
    name: 'Empty watchlist',
    title: 'Your watchlist is empty',
    text: 'Star the stocks you follow, and their live prices will show up here.',
    button: 'Browse all stocks',
    options: [
      option('current', 'Tap the star', 'A pointer shows what to press.', <TapTheStar />),
      option('row', 'Starred row', 'A star lands on a stock.', <StarredRow />),
      option('coin', 'Coin', 'The star turns over and comes back gold.', <Coin />),
      option('fall', 'Falling stars', 'Stars drop in and bounce.', <Falling />),
      option('rows', 'One by one', 'Three stocks get their star in turn.', <OneByOne />),
    ],
  },
  {
    name: 'No search results',
    title: 'No match for “aple”',
    text: 'Check the spelling, or try a symbol like AAPL.',
    button: 'Clear search',
    options: [
      option('current', 'Head shake', 'The search box shakes its head.', <HeadShake />),
      option('logos', 'Magnifier', 'It looks along the logos and finds a gap.', <MissingLogo />),
      option('cards', 'Turned cards', 'Three cards turn over, all blank.', <TurnedCards />),
    ],
  },
  {
    name: 'Page not found',
    title: 'Page not found',
    text: "This address doesn't lead anywhere.",
    button: 'See all stocks',
    options: [
      option('current', 'Lost', 'The live dot wanders off.', <LostDot />),
      option('unfinished', 'Unfinished chart', 'The line stops partway.', <UnfinishedCard />),
      option('number', '404 chart', 'The price line writes the number.', <NumberLine />),
      option('edge', 'Off the edge', 'The price runs off the end of its chart.', <OffTheEdge />),
      option('torn', 'Torn card', 'A stock card splits in two.', <Torn />),
    ],
  },
];

export const OFFLINE_SCREEN: EmptyScreen = {
  name: 'Connection lost',
  title: "Couldn't load stocks",
  text: 'Check your connection, then try again.',
  button: 'Try again',
  options: [
    option('current', 'Waiting rows', 'The rows that are missing, in grey.', <WaitingRows />),
    option('text', 'Text only', 'The words ease in, with no picture.', null),
    option('last', 'Last price', 'The line stops at the last price it got.', <LastPrice />),
    option('trying', 'Trying', 'Two dots leave the phone and never arrive.', <Trying />),
    option('squiggle', 'Squiggle', 'Matches the chart that failed to load.', <Squiggle />),
  ],
};
