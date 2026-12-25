// Outline shapes from Heroicons (MIT, © Tailwind Labs), drawn on a 24 × 24 grid.
export const ICONS = {
  back: 'M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18',
  // These four are drawn here, in the same style.
  candleDown: 'M7 5v3m0 9v3M5 8h4v9H5Z',
  candleUp: 'M17 3v4m0 8v4M15 7h4v8h-4Z',
  chartArea: 'M3 17l5.5-6.5 4.5 4L21 6V21H3Z',
  chartLine: 'M3 17l5.5-6.5 4.5 4L21 6',
  close: 'M6 18 18 6M6 6l12 12',
  next: 'm9 5 7 7-7 7',
  previous: 'm15 5-7 7 7 7',
  search: 'm21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z',
  star: 'M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z',
} as const;
export type IconName = keyof typeof ICONS;

// Drawn on an 8 × 7 grid.
export const ARROWS = { up: 'M4 0 8 7H0Z', down: 'M4 7 0 0h8Z' } as const;

const STAR =
  'm12 3.2 2.62 5.62 6.13.8-4.5 4.24 1.15 6.09L12 16.98l-5.4 2.97 1.15-6.09-4.5-4.24 6.13-.8Z';

// Drawn on a 24 × 24 grid. A chosen tab without a solid shape gets thicker lines.
export const TAB_ICONS = {
  Home: {
    outline:
      'M4 10.4 10.9 4.6a1.7 1.7 0 0 1 2.2 0L20 10.4v8.1a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 18.5ZM9.5 20.3v-4.6a1.2 1.2 0 0 1 1.2-1.2h2.6a1.2 1.2 0 0 1 1.2 1.2v4.6',
    solid:
      'M4 10.4 10.9 4.6a1.7 1.7 0 0 1 2.2 0L20 10.4v8.1a1.8 1.8 0 0 1-1.8 1.8h-3v-4.4a1.2 1.2 0 0 0-1.2-1.2h-4a1.2 1.2 0 0 0-1.2 1.2v4.4h-3A1.8 1.8 0 0 1 4 18.5Z',
  },
  Search: {
    outline: 'M17.5 10.75a6.75 6.75 0 1 1-13.5 0 6.75 6.75 0 0 1 13.5 0ZM15.7 15.7l4.55 4.55',
    solid: null,
  },
  Watchlist: { outline: STAR, solid: STAR },
};

export type TabName = keyof typeof TAB_ICONS;

// Shapes in the pictures on the empty and loading screens.
export const DRAWINGS = {
  chartSkeleton:
    'M0 27.1C0.8 27.6 3 29.4 4.5 29.6S7.6 29.1 9.1 28.7 12.1 27.5 13.6 27.2 16.7 26.4 18.2 26.6 21.2 28.6 22.7 28.5 25.8 27.2 27.3 26.4 30.3 24.5 31.8 23.3 34.8 19.7 36.4 19.3 39.4 20.4 40.9 20.4 43.9 19.3 45.5 18.9 48.5 18.6 50 17.7 53 13.9 54.5 13.6 57.6 15.3 59.1 15.8 62.1 16.2 63.6 16.7 66.7 19.2 68.2 19 71.2 16.1 72.7 15.9 75.8 17.2 77.3 17.5 80.3 17.5 81.8 18 84.8 21 86.4 20.8 89.4 17.7 90.9 16.8 93.9 15.8 95.5 15.2 99.2 13.2 100 12.8',
  pointer: 'M192 52l6 22 5-8 9-3z',
} as const;
