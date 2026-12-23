import { COLORS } from '@mini-trading/shared/client';
import { Image, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@/components/shared/text';
import { space } from '@/theme';
import { PriceStatus } from './price-status';

export function Header({ title }: { title?: string }) {
  const { top } = useSafeAreaInsets();
  return (
    <View style={{ paddingTop: top }}>
      <View style={styles.header}>
        {title ? (
          <Text accessibilityRole="header" size="title" font="heading" color={COLORS.brand}>
            {title}
          </Text>
        ) : (
          <View accessible accessibilityLabel="Sarwa trade" style={styles.brand}>
            <Image source={require('../../../assets/sarwa-logo.png')} style={styles.logo} />
            <Text size="brand" font="medium" color={COLORS.brand}>
              trade
            </Text>
          </View>
        )}
        <PriceStatus />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: space(15),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space(3.5),
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: space(1.5) },
  logo: { width: space(22.75), height: space(4.5) },
});
