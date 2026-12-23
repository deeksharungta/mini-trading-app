// The same steps as Tailwind on the website, so space(3) is 12.
export const space = (steps: number) => steps * 4;

export const FONTS = {
  regular: 'Figtree_400Regular',
  medium: 'Figtree_500Medium',
  semibold: 'Figtree_600SemiBold',
} as const;

export const FONT_SIZES = { small: 12, label: 13, body: 14, row: 15, link: 16, brand: 19 } as const;

export const RADII = { round: 999 } as const;
