import { COLORS, formatPrice, usePriceFlash } from '@mini-trading/shared/client';
import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { EASE_IN_OUT, FONT_SIZES } from '@/theme';
import { Text, type TextSize } from './text';

const AnimatedText = Animated.createAnimatedComponent(Text);

interface LivePriceProps {
  price: number;
  size?: TextSize;
}

export function LivePrice({ price, size = 'row' }: LivePriceProps) {
  const flash = usePriceFlash(price);
  const text = formatPrice(price);
  const flashColor = flash ? COLORS[flash] : COLORS.ink;
  const strength = useSharedValue(0);
  const style = useAnimatedStyle(() => ({
    color: interpolateColor(strength.get(), [0, 1], [COLORS.ink, flashColor]),
  }));
  useEffect(() => {
    strength.set(
      withSequence(
        withTiming(1, { duration: 225, easing: EASE_IN_OUT }),
        withTiming(0, { duration: 675, easing: EASE_IN_OUT }),
      ),
    );
  }, [text, strength]);

  return (
    <AnimatedText
      size={size}
      font="semibold"
      numberOfLines={1}
      // The large price shrinks to fit when the phone's text is large.
      adjustsFontSizeToFit={size === 'price'}
      style={[size === 'price' && styles.price, style]}
    >
      {text}
    </AnimatedText>
  );
}

const styles = StyleSheet.create({
  // The website's `tracking-tight`.
  price: { letterSpacing: -0.025 * FONT_SIZES.price },
});
