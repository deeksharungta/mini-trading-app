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
