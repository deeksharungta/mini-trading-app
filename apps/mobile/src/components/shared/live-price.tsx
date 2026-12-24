import { COLORS, formatPrice, usePriceFlash } from '@mini-trading/shared/client';
import { useEffect } from 'react';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { EASE_IN_OUT } from '@/theme';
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
    strength.set(
      withSequence(
        withTiming(1, { duration: 225, easing: EASE_IN_OUT }),
        withTiming(0, { duration: 675, easing: EASE_IN_OUT }),
      ),
    );
  }, [text, strength]);

  return (
    <AnimatedText size={size} font="semibold" style={style}>
      {text}
    </AnimatedText>
  );
}
