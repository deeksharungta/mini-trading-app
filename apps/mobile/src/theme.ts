import { COLORS, type Direction } from '@mini-trading/shared/client';
import { Easing, FadeInDown, Keyframe } from 'react-native-reanimated';

// The same steps as Tailwind on the website, so space(3) is 12.
export const space = (steps: number) => steps * 4;

export const FONTS = {
  regular: 'Figtree_400Regular',
  medium: 'Figtree_500Medium',
  semibold: 'Figtree_600SemiBold',
  heading: 'Newsreader_700Bold',
} as const;

export const FONT_SIZES = {
  tab: 11,
  small: 12,
  label: 13,
  body: 14,
  row: 15,
  link: 16,
  brand: 19,
  heading: 18,
  name: 24,
  title: 32,
  price: 36,
} as const;

// Lets people have larger text, up to the point where a stock row would break.
export const LARGEST_TEXT = 1.4;

export const RADII = { skeleton: 4, button: 8, card: 14, round: 999 } as const;

export const CARD = {
  borderWidth: 1,
  borderColor: COLORS.line,
  borderRadius: RADII.card,
  backgroundColor: COLORS.card,
} as const;
export const CARD_SHADOW = `0 10px 15px ${COLORS.brand}0d`;
export const FLOATING_SHADOW = `0 8px 24px ${COLORS.brand}24`;

export const SCREEN_MARGIN = space(5);
export const TAB_BAR_HEIGHT = space(15.5);
export const ICON_SIZE = space(6);
export const LOGO_SIZE = space(10.5);
export const LARGE_LOGO_SIZE = space(12.5);
export const CHART_HEIGHT = space(50);
export const SPARKLINE = { width: space(15), height: space(7), lineShare: 0.8 } as const;
export const WIDE_SPARKLINE = { width: space(24), height: space(11) } as const;

export const PILL_COLOR = `${COLORS.gain}24`;

export const DIRECTION_COLORS: Record<Direction, string> = {
  up: COLORS.gain,
  down: COLORS.loss,
  flat: COLORS.muted,
};

export const SHIMMER_TIME = 1400;

// The same curve as the website.
export const SMOOTH_CURVE = [0.23, 1, 0.32, 1] as const;
export const SMOOTH = Easing.bezier(...SMOOTH_CURVE);
export const EASE_OUT = Easing.out(Easing.quad);

export const ENTER = FadeInDown.duration(300)
  .easing(EASE_OUT)
  .withInitialValues({ opacity: 0, transform: [{ translateY: space(2) }] });

export const EASE_IN_OUT = Easing.inOut(Easing.quad);
const STAR_REST = { transform: [{ scale: 1 }, { rotate: '0deg' }] };

export const starAdd = () =>
  new Keyframe({
    0: STAR_REST,
    25: { transform: [{ scale: 0.6 }, { rotate: '-36deg' }], easing: EASE_IN_OUT },
    60: { transform: [{ scale: 1.35 }, { rotate: '15deg' }], easing: EASE_IN_OUT },
    100: { ...STAR_REST, easing: EASE_IN_OUT },
  }).duration(500);

export const starRemove = () =>
  new Keyframe({
    0: STAR_REST,
    40: { transform: [{ scale: 0.75 }, { rotate: '-15deg' }], easing: EASE_IN_OUT },
    100: { ...STAR_REST, easing: EASE_IN_OUT },
  }).duration(300);
