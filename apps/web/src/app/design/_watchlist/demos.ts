import type { Source } from '../source-link';
import type { Move } from './moves';

export interface Demo {
  move: Move;
  name: string;
  about: string;
  source?: Source;
}

export const DEMOS: Demo[] = [
  {
    move: 'spring',
    name: 'Spring',
    about: 'Shrinks when pressed, then springs up with a tilt.',
    source: { app: 'Family', url: 'https://x.com/benjitaylor/status/1709315850636013674' },
  },
  {
    move: 'float',
    name: 'Float',
    about: 'Small copies float up out of the icon.',
    source: {
      app: 'ASOS',
      url: 'https://medium.com/the-vue-storefront-journal/creating-an-animated-wishlist-component-for-vue-storefront-9de8d0ada2ea',
    },
  },
  { move: 'pop', name: 'Pop', about: 'Spins and pops with six sparks. Removing is instant.' },
  { move: 'flip', name: 'Flip', about: 'Turns over like a coin, then turns back.' },
  { move: 'fill', name: 'Fill up', about: 'Gold rises from the bottom, then drains out.' },
  { move: 'trace', name: 'Trace', about: 'A gold line draws it, then it fills.' },
  { move: 'drop', name: 'Drop', about: 'Lands with a ring, then tips over and falls off.' },
  { move: 'pieces', name: 'Pieces', about: 'Five parts fly in and join, then break apart.' },
  {
    move: 'burst',
    name: 'Burst',
    about: 'A bubble opens into a ring, and coloured dots fly off.',
    source: { app: 'X', url: 'https://css-tricks.com/?p=243111' },
  },
  {
    move: 'bounce',
    name: 'Bounce',
    about: 'One quick bounce: up, slightly under, back.',
    source: {
      app: 'Instagram',
      url: 'https://dev.to/rodrigoantunes/instagram-style-like-animation-3bb3',
    },
  },
  {
    move: 'shop',
    name: 'Logo drop',
    about: 'The logo pops up and drops into the icon, which dips twice.',
    source: {
      app: 'Shop',
      url: 'https://shopify.engineering/building-add-to-favorite-animation-shop-app',
    },
  },
  {
    move: 'swap',
    name: 'Spin swap',
    about: 'One icon spins out and the next spins in. Best with the plus.',
    source: {
      app: 'Spotify',
      url: 'https://community.spotify.com/t5/Community-Blog/The-Heart-button-is-being-replaced-with-a-Plus-button/ba-p/5508370',
    },
  },
  {
    move: 'replace',
    name: 'Replace',
    about: 'The old icon leaves at the top, and the new one comes up from below.',
    source: { app: 'Apple', url: 'https://developer.apple.com/videos/play/wwdc2025/337/' },
  },
  {
    move: 'party',
    name: 'Rainbow',
    about: 'Wiggles and runs through every colour for a second.',
    source: {
      app: 'YouTube',
      url: 'https://9to5google.com/2022/04/25/youtube-on-mobile-gains-a-colorful-new-like-button-animation/',
    },
  },
];
