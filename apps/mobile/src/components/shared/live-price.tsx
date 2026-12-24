import { COLORS, formatPrice, usePriceFlash } from '@mini-trading/shared/client';
import { useEffect } from 'react';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { EASE_OUT } from '@/theme';
import { Text, type TextSize } from './text';

const AnimatedText = Animated.createAnimatedComponent(Text);

export function LivePrice({ price, size = 'row' }: { price: number; size?: TextSize }) {
  const flash = usePriceFlash(price);
  const text = formatPrice(price);
  const flashColor = flash ? COLORS[flash] : COLORS.ink;
  const strength = useSharedValue(0);
  const style = useAnimatedStyle(() => ({
    color: interpolateColor(strength.get(), [0, 1], [COLORS.ink, flashColor]),
  }));
  useEffect(() => {
    strength.set(1);
    strength.set(withDelay(100, withTiming(0, { duration: 300, easing: EASE_OUT })));
  }, [text, strength]);

  return (
    <AnimatedText size={size} font="semibold" style={style}>
      {text}
    </AnimatedText>
  );
}
