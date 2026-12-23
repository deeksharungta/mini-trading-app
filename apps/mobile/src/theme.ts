import { COLORS, type Direction } from '@mini-trading/shared/client';
import { Easing, FadeInDown, Keyframe } from 'react-native-reanimated';

// The same steps as Tailwind on the website, so space(3) is 12.
export const space = (steps: number) => steps * 4;

export const FONTS = {
  regular: 'Figtree_400Regular',
  medium: 'Figtree_500Medium',
  semibold: 'Figtree_600SemiBold',
  heading: 'DMSerifDisplay_400Regular',
} as const;

export const FONT_SIZES = {
  tab: 11,
  small: 12,
  label: 13,
  body: 14,
  row: 15,
  link: 16,
  section: 17,
  brand: 19,
  name: 24,
  title: 28,
  price: 36,
} as const;

// Lets people have larger text, up to the point where a stock row would break.
export const LARGEST_TEXT = 1.4;

export const RADII = { skeleton: 4, button: 8, input: 10, card: 14, round: 999 } as const;

export const CARD = {
  borderWidth: 1,
  borderColor: COLORS.line,
  borderRadius: RADII.card,
  backgroundColor: COLORS.card,
} as const;
export const CARD_SHADOW = `0 10px 15px ${COLORS.brand}0d`;

export const SCREEN_MARGIN = space(3);
export const CARD_WIDTH = space(34);
export const ICON_SIZE = space(6);
export const CHART_HEIGHT = space(50);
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

export const starPop = () =>
  new Keyframe({
    0: { transform: [{ scale: 0.3 }, { rotate: '-70deg' }] },
    50: { transform: [{ scale: 1.35 }, { rotate: '10deg' }], easing: EASE_OUT },
    100: { transform: [{ scale: 1 }, { rotate: '0deg' }], easing: EASE_OUT },
  }).duration(500);
