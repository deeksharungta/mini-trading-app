import { COLORS, type Direction } from '@mini-trading/shared/client';
import { Easing, FadeInDown } from 'react-native-reanimated';

// The same steps as Tailwind on the website, so space(3) is 12.
export const space = (steps: number) => steps * 4;

export const FONTS = {
  regular: 'Figtree_400Regular',
  medium: 'Figtree_500Medium',
  semibold: 'Figtree_600SemiBold',
} as const;

export const FONT_SIZES = { small: 12, label: 13, body: 14, row: 15, link: 16, brand: 19 } as const;

export const RADII = { skeleton: 4, button: 8, card: 14, round: 999 } as const;

export const SPARKLINE = { width: space(15), height: space(7), lineHeight: space(5.5) } as const;

export const DIRECTION_COLORS: Record<Direction, string> = {
  up: COLORS.gain,
  down: COLORS.loss,
  flat: COLORS.muted,
};

export const EASE_OUT = Easing.out(Easing.quad);

export const ENTER = FadeInDown.duration(300)
  .easing(EASE_OUT)
  .withInitialValues({ opacity: 0, transform: [{ translateY: space(2) }] });
