import { COLORS } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { LOGO_SIZE, RADII, space, SPARKLINE } from '@/theme';
import { rowStyles } from './row-layout';
import { Shimmer } from './skeleton';

// Enough rows to fill a tall phone.
export const FIRST_ROWS = 14;

export function ListSkeleton() {
  return (
    <View accessible accessibilityLabel="Loading stocks" style={styles.list}>
      <Rows />
      <Shimmer />
    </View>
  );
}

function Rows() {
  return Array.from({ length: FIRST_ROWS }, (_, index) => (
    <View key={index} style={rowStyles.row}>
      <View style={styles.logo} />
      <View style={rowStyles.name}>
        <View style={[styles.block, styles.name]} />
        <View style={[styles.block, styles.small]} />
      </View>
      <View style={[styles.block, styles.line]} />
      <View style={rowStyles.price}>
        <View style={[styles.block, styles.price]} />
        <View style={[styles.block, styles.small]} />
      </View>
    </View>
  ));
}

const styles = StyleSheet.create({
  list: { overflow: 'hidden' },
  block: { borderRadius: RADII.skeleton, backgroundColor: COLORS.line },
  logo: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    borderRadius: RADII.round,
    backgroundColor: COLORS.line,
  },
  name: { width: space(24), height: space(3.5) },
  price: { width: space(16), height: space(3.5) },
  small: { width: space(12), height: space(3) },
  line: { width: SPARKLINE.width, height: SPARKLINE.height * SPARKLINE.lineShare },
});
