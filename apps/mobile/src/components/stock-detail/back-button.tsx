import { COLORS } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { Icon } from '@/components/shared/icon';
import { PressScale } from '@/components/shared/press-scale';
import { useAppNavigation } from '@/hooks/use-app-navigation';
import { space } from '@/theme';

export function BackButton() {
  const navigation = useAppNavigation();
  return (
    <View style={styles.bar}>
      <PressScale
        accessibilityLabel="Back"
        scaleTo={0.9}
        onPress={() => navigation.goBack()}
        style={styles.button}
      >
        <Icon name="back" color={COLORS.brand} />
      </PressScale>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', paddingHorizontal: space(0.5) },
  button: {
    width: space(11),
    height: space(11),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
