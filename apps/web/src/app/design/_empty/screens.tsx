import type { ReactNode } from 'react';
import { UnfinishedCard } from '@/components/shared/not-found';
import { StarredRow } from '@/components/stock-list/empty-watchlist';
import { MissingLogo } from '@/components/stock-list/no-matches';
import type { Option } from '../picker';
import { NumberLine, OffTheEdge, Torn, Wandering } from './missing-pictures';
import { FlatLine, Signal, Squiggle, Unplugged } from './offline-pictures';
import { Eyes, Radar, Refused, TurnedCards } from './search-pictures';
import { Coin, Constellation, Falling, OneByOne, Orbit, Tap } from './watchlist-pictures';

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
      option('current', 'Starred row', 'A star lands on a stock.', <StarredRow />),
      option('tap', 'Tap the star', 'A pointer shows what to press.', <Tap />),
      option('coin', 'Coin', 'The star turns over and comes back gold.', <Coin />),
      option('sky', 'Constellation', 'Five points join up into a star.', <Constellation />),
      option('fall', 'Falling stars', 'Stars drop in and bounce.', <Falling />),
      option('rows', 'One by one', 'Three stocks get their star in turn.', <OneByOne />),
      option('orbit', 'Orbit', 'Company logos go round a star.', <Orbit />),
    ],
  },
  {
    name: 'No search results',
    title: 'No match for “aple”',
    text: 'Check the spelling, or try a symbol like AAPL.',
    button: 'Clear search',
    options: [
      option('current', 'Magnifier', 'It looks along the logos and finds a gap.', <MissingLogo />),
      option('eyes', 'Eyes', 'They look left, then right, then blink.', <Eyes />),
      option('radar', 'Radar', 'One sweep, and nothing stays on the screen.', <Radar />),
      option('cards', 'Turned cards', 'Three cards turn over, all blank.', <TurnedCards />),
      option('refused', 'Head shake', 'The search box shakes its head.', <Refused />),
    ],
  },
  {
    name: 'Page not found',
    title: 'Page not found',
    text: "This address doesn't lead anywhere.",
    button: 'See all stocks',
    options: [
      option('current', 'Unfinished chart', 'The line stops partway.', <UnfinishedCard />),
      option('number', '404 chart', 'The price line writes the number.', <NumberLine />),
      option('edge', 'Off the edge', 'The price runs off the end of its chart.', <OffTheEdge />),
      option('torn', 'Torn card', 'A stock card splits in two.', <Torn />),
      option('lost', 'Lost', 'The live dot wanders off.', <Wandering />),
    ],
  },
];

export const OFFLINE_SCREEN: EmptyScreen = {
  name: 'Connection lost',
  title: "Couldn't load stocks",
  text: 'Check your connection, then try again.',
  button: 'Try again',
  options: [
    option('current', 'Text only', 'The words ease in, with no picture.', null),
    option('squiggle', 'Squiggle', 'Matches the chart that failed to load.', <Squiggle />),
    option('plug', 'Unplugged', 'The plug almost reaches the socket.', <Unplugged />),
    option('signal', 'Signal', 'Three bars light up, then get crossed out.', <Signal />),
    option('flat', 'Flat line', 'One last beat, then nothing.', <FlatLine />),
  ],
};
