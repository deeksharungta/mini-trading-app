import { COLORS } from '@mini-trading/shared/client';
import { Text as NativeText, type TextProps as NativeTextProps } from 'react-native';
import { FONTS, FONT_SIZES } from '@/theme';

// Lets people have larger text, up to the point where a stock row would break.
const LARGEST_TEXT = 1.4;

interface TextProps extends NativeTextProps {
  size?: keyof typeof FONT_SIZES;
  font?: keyof typeof FONTS;
  color?: string;
}

export function Text({
  size = 'body',
  font = 'regular',
  color = COLORS.ink,
  style,
  ...props
}: TextProps) {
  return (
    <NativeText
      maxFontSizeMultiplier={LARGEST_TEXT}
      style={[
        {
          color,
          fontFamily: FONTS[font],
          fontSize: FONT_SIZES[size],
          fontVariant: ['tabular-nums'],
        },
        style,
      ]}
      {...props}
    />
  );
}
