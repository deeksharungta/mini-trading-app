import { COLORS, formatPrice, usePriceFlash } from '@mini-trading/shared/client';
import { useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { Text, type TextSize } from '@/components/ui/text';
import { EASE_IN_OUT, FONT_SIZES } from '@/theme';

interface LivePriceProps {
  price: number;
  size?: TextSize;
}

export function LivePrice({ price, size = 'row' }: LivePriceProps) {
  const flash = usePriceFlash(price);
  const isMotionReduced = useReducedMotion();
  const [strength] = useState(() => new Animated.Value(0));
  const text = formatPrice(price);
  const look = {
    size,
    font: 'semibold',
    numberOfLines: 1,
    // The large price shrinks to fit when the phone's text is large.
    adjustsFontSizeToFit: size === 'price',
    style: size === 'price' && styles.price,
  } as const;

  useEffect(() => {
    if (!flash || isMotionReduced) return;
    const fadeTo = (toValue: number, duration: number) =>
      Animated.timing(strength, { toValue, duration, easing: EASE_IN_OUT, useNativeDriver: true });
    Animated.sequence([fadeTo(1, 225), fadeTo(0, 675)]).start();
  }, [text, flash, isMotionReduced, strength]);

  return (
    <View>
      <Text {...look}>{text}</Text>
      {/* Fading a coloured copy keeps scrolling smooth. Changing the text's colour redraws the list. */}
      <Animated.View aria-hidden style={[StyleSheet.absoluteFill, { opacity: strength }]}>
        <Text {...look} color={COLORS[flash ?? 'ink']}>
          {text}
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  // The website's `tracking-tight`.
  price: { letterSpacing: -0.025 * FONT_SIZES.price },
});
