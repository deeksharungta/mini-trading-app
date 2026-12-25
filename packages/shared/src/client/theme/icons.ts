// Outline shapes from Heroicons (MIT, © Tailwind Labs), drawn on a 24 × 24 grid.
export const ICONS = {
  back: 'M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18',
  // These four are drawn here, in the same style.
  candleDown: 'M7 5v3m0 9v3M5 8h4v9H5Z',
  candleUp: 'M17 3v4m0 8v4M15 7h4v8h-4Z',
  chartArea: 'M3 17l5.5-6.5 4.5 4L21 6V21H3Z',
  chartLine: 'M3 17l5.5-6.5 4.5 4L21 6',
  close: 'M6 18 18 6M6 6l12 12',
  search: 'm21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z',
  star: 'M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z',
} as const;
export type IconName = keyof typeof ICONS;

// Drawn on an 8 × 7 grid.
export const ARROWS = { up: 'M4 0 8 7H0Z', down: 'M4 7 0 0h8Z' } as const;
