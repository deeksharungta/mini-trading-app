import { COLORS } from '@mini-trading/shared/client';
import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { EASE_OUT, space } from '@/theme';
import { Text } from './text';

// The digit rolls in for the first part, then its colour fades for the rest.
const ROLLED_IN = 0.3;

export function ChangedDigit({ digit, flash }: { digit: string; flash: 'gain' | 'loss' }) {
  const progress = useSharedValue(0);
  const start = flash === 'gain' ? space(1) : -space(1);

  useEffect(() => {
    progress.set(withTiming(1, { duration: 700, easing: EASE_OUT }));
  }, [progress]);

  const roll = useAnimatedStyle(() => ({
    opacity: interpolate(progress.get(), [0, ROLLED_IN], [0, 1], 'clamp'),
    transform: [{ translateY: interpolate(progress.get(), [0, ROLLED_IN], [start, 0], 'clamp') }],
  }));
  const fade = useAnimatedStyle(() => ({
    opacity: interpolate(progress.get(), [ROLLED_IN, 1], [1, 0], 'clamp'),
  }));

  return (
    <Animated.View style={roll}>
      <Text size="row" font="semibold">
        {digit}
      </Text>
      <Animated.View style={[StyleSheet.absoluteFill, fade]}>
        <Text size="row" font="semibold" color={COLORS[flash]}>
          {digit}
        </Text>
      </Animated.View>
    </Animated.View>
  );
}
