import { COLORS } from '@mini-trading/shared/client';
import { StyleSheet } from 'react-native';
import { RADII, space } from '@/theme';
import { PressScale } from './press-scale';
import type { TappableProps } from './tappable';
import { Text } from './text';

export function Button({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <PressScale onPress={onPress} style={styles.button}>
      <Text font="semibold" color={COLORS.card}>
        {label}
      </Text>
    </PressScale>
  );
}

export function IconButton(props: TappableProps) {
  return <PressScale scaleTo={0.9} style={styles.icon} {...props} />;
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
  icon: {
    width: space(11),
    height: space(11),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
