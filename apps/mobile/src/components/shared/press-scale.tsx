import Animated, { useSharedValue, withTiming } from 'react-native-reanimated';
import { Tappable, type TappableProps } from './tappable';

interface PressScaleProps extends TappableProps {
  scaleTo?: number;
}

export function PressScale({ scaleTo = 0.97, ...props }: PressScaleProps) {
  const scale = useSharedValue(1);
  const animateTo = (value: number) => scale.set(withTiming(value, { duration: 150 }));
  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Tappable
        accessibilityRole="button"
        onPressIn={() => animateTo(scaleTo)}
        onPressOut={() => animateTo(1)}
        {...props}
      />
    </Animated.View>
  );
}
