import {
  ARROWS,
  COLORS,
  formatPercent,
  formatPrice,
  usePriceFlash,
  type Change,
} from '@mini-trading/shared/client';
import { useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { Skeleton } from '@/components/ui/skeleton';
import { Text, type TextSize } from '@/components/ui/text';
import { DIRECTION_COLORS, EASE_IN_OUT, FONT_SIZES, space } from '@/theme';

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

interface PercentChangeProps {
  change: Change;
  size?: TextSize;
}

export function PercentChange({ change, size = 'label' }: PercentChangeProps) {
  const { direction, percent } = change;
  const color = DIRECTION_COLORS[direction];
  return (
    <View style={styles.change}>
      {direction !== 'flat' && (
        <Svg width={space(2)} height={space(1.75)} viewBox="0 0 8 7">
          <Path d={ARROWS[direction]} fill={color} />
        </Svg>
      )}
      <Text
        size={size}
        font="medium"
        color={color}
        numberOfLines={1}
        adjustsFontSizeToFit
        style={styles.percent}
      >
        {formatPercent(percent)}
      </Text>
    </View>
  );
}

// The change for a period that may still be loading, or may have failed.
export function OptionalChange({ change, isLoading }: { change?: Change; isLoading?: boolean }) {
  if (change) return <PercentChange change={change} />;
  if (isLoading) return <Skeleton width={space(12)} height={space(4)} />;
  return <Text color={COLORS.muted}>–</Text>;
}

const styles = StyleSheet.create({
  // The website's `tracking-tight`.
  price: { letterSpacing: -0.025 * FONT_SIZES.price },
  change: { flexDirection: 'row', alignItems: 'center', gap: space(1) },
  percent: { flexShrink: 1 },
});
