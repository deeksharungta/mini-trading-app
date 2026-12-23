import { COLORS } from '@mini-trading/shared/client';
import { Pressable, StyleSheet } from 'react-native';
import Animated, { useSharedValue, withTiming } from 'react-native-reanimated';
import { RADII, space } from '@/theme';
import { Text } from './text';

export function Button({ label, onPress }: { label: string; onPress: () => void }) {
  const scale = useSharedValue(1);
  const scaleTo = (value: number) => scale.set(withTiming(value, { duration: 150 }));
  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        onPressIn={() => scaleTo(0.97)}
        onPressOut={() => scaleTo(1)}
        style={styles.button}
      >
        <Text font="semibold" color={COLORS.card}>
          {label}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: space(11),
    justifyContent: 'center',
    marginTop: space(5),
    paddingHorizontal: space(5),
    borderRadius: RADII.button,
    backgroundColor: COLORS.brand,
  },
});
