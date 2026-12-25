import { COLORS, type TabName } from '@mini-trading/shared/client';
import { Image, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PriceStatus } from '@/components/shared/price-status';
import { Text } from '@/components/ui/text';
import { SCREEN_MARGIN, space } from '@/theme';

export function Header({ tab }: { tab: TabName }) {
  const { top } = useSafeAreaInsets();
  return (
    <View style={[styles.header, { marginTop: top }]}>
      {tab === 'Home' ? (
        <View accessible accessibilityLabel="Sarwa trade" style={styles.brand}>
          <Image source={require('../../../assets/sarwa-logo.png')} style={styles.logo} />
          <Text size="brand" font="medium" color={COLORS.brand}>
            trade
          </Text>
        </View>
      ) : (
        <Text
          accessibilityRole="header"
          size="title"
          font="heading"
          color={COLORS.brand}
          // The title is already large, and the price status needs the rest of the line.
          maxFontSizeMultiplier={1.1}
        >
          {tab}
        </Text>
      )}
      <View style={styles.status}>
        <PriceStatus />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: space(14),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space(3),
    paddingHorizontal: SCREEN_MARGIN,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: space(1.5) },
  logo: { width: space(22.75), height: space(4.5) },
  status: { flexShrink: 1 },
});
