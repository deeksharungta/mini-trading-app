import { COLORS } from '@mini-trading/shared/client';
import { type PressableProps, type StyleProp, StyleSheet, type ViewStyle } from 'react-native';
import { PressScale } from '@/components/shared/press-scale';
import { RADII, space } from '@/theme';

interface RoundButtonProps extends PressableProps {
  style?: StyleProp<ViewStyle>;
}

export function RoundButton({ style, ...props }: RoundButtonProps) {
  return <PressScale scaleTo={0.9} style={[styles.button, style]} {...props} />;
}

const styles = StyleSheet.create({
  button: {
    width: space(11),
    height: space(11),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: RADII.round,
    backgroundColor: COLORS.card,
  },
});
