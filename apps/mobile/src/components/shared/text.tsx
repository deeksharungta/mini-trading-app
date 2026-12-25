import { COLORS } from '@mini-trading/shared/client';
import { Text as NativeText, type TextProps as NativeTextProps } from 'react-native';
import { FONTS, FONT_SIZES, LARGEST_TEXT } from '@/theme';

export type TextSize = keyof typeof FONT_SIZES;

interface TextProps extends NativeTextProps {
  size?: TextSize;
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
          fontVariant: ['lining-nums', 'tabular-nums'],
        },
        style,
      ]}
      {...props}
    />
  );
}
