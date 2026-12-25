import type { Source } from '../source-link';

export type BarLook = 'flat' | 'glass' | 'icons' | 'line' | 'tint' | 'pill' | 'dark';
export type IconStyle = (typeof ICON_STYLES)[number]['id'];

export const ICON_STYLES = [
  { id: 'simple', name: 'Simple' },
  { id: 'fill', name: 'Fills in' },
  { id: 'thin', name: 'Thin' },
  { id: 'soft', name: 'Rounded' },
  { id: 'duo', name: 'Two tones' },
  { id: 'solid', name: 'Solid' },
  { id: 'dot', name: 'Coloured dot' },
] as const;

interface Bar {
  id: BarLook;
  name: string;
  about: string;
  icons: IconStyle;
  source?: Source;
}

export const BARS: Bar[] = [
  {
    id: 'flat',
    name: 'Flat',
    about: 'A white bar with labels. The chosen icon fills in.',
    icons: 'fill',
  },
  {
    id: 'glass',
    name: 'Glass',
    about: 'See-through and floating, so the list blurs behind it. Scroll the list to see.',
    icons: 'simple',
    source: {
      app: 'Public',
      url: 'https://apps.apple.com/us/app/public-invest-trade/id1204112719',
    },
  },
  {
    id: 'icons',
    name: 'Glass, only icons',
    about: 'The same glass, but shorter. The names are gone, so the icons have to be clear.',
    icons: 'soft',
    source: { app: 'Wealthsimple', url: 'https://apps.apple.com/ca/app/wealthsimple/id1403491709' },
  },
  {
    id: 'line',
    name: 'Short line',
    about: 'Thin icons, and a short green line that slides along the top edge.',
    icons: 'thin',
  },
  {
    id: 'tint',
    name: 'Soft tint',
    about: 'A pale green shape slides behind the chosen icon.',
    icons: 'duo',
    source: {
      app: 'Material Design',
      url: 'https://m3.material.io/components/navigation-bar/overview',
    },
  },
  {
    id: 'pill',
    name: 'Opens up',
    about: 'Only icons, until the chosen one opens to show its name.',
    icons: 'solid',
  },
  {
    id: 'dark',
    name: 'Dark green',
    about: 'Sarwa’s green, with their lime for the dot in the chosen icon.',
    icons: 'dot',
  },
];
