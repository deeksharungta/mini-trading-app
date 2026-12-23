import { COLORS } from '@mini-trading/shared/client';
import { Pressable, StyleSheet } from 'react-native';
import { RADII, space } from '@/theme';
import { Text } from './text';

export function Button({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Text font="semibold" color={COLORS.card}>
        {label}
      </Text>
    </Pressable>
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
  pressed: { opacity: 0.8 },
});
