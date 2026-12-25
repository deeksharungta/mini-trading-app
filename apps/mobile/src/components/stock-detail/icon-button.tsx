import { StyleSheet } from 'react-native';
import { PressScale } from '@/components/shared/press-scale';
import type { TappableProps } from '@/components/shared/tappable';
import { space } from '@/theme';

export function IconButton(props: TappableProps) {
  return <PressScale scaleTo={0.9} style={styles.button} {...props} />;
}

const styles = StyleSheet.create({
  button: {
    width: space(11),
    height: space(11),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
