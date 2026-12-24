import { COLORS } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { useLoop } from '@/hooks/use-loop';
import { CARD, RADII, space, SPARKLINE } from '@/theme';
import { rowStyles } from './stock-row';

// Enough rows to fill a tall phone.
export const FIRST_ROWS = 14;
const ROLL_TIME = 15_000;

export function ListSkeleton() {
  const progress = useLoop(ROLL_TIME);
  const rolling = useAnimatedStyle(() => ({
    transform: [{ translateY: `${progress.get() * -100}%` }],
  }));

  return (
    <View accessible accessibilityLabel="Loading stocks" style={styles.card}>
      <Animated.View style={rolling}>
        <Rows />
        {/* A second copy, so there is no gap when the first rolls away. */}
        <View style={styles.copy}>
          <Rows />
        </View>
      </Animated.View>
    </View>
  );
}

function Rows() {
  return Array.from({ length: FIRST_ROWS }, (_, index) => (
    <View key={index} style={[rowStyles.row, styles.row]}>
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
  card: { ...CARD, overflow: 'hidden' },
  copy: { position: 'absolute', top: '100%', left: 0, right: 0 },
  row: { borderBottomWidth: 1, borderColor: COLORS.line },
  block: { borderRadius: RADII.skeleton, backgroundColor: COLORS.line },
  logo: {
    width: space(10),
    height: space(10),
    borderRadius: RADII.round,
    backgroundColor: COLORS.line,
  },
  name: { width: space(24), height: space(3.5) },
  price: { width: space(16), height: space(3.5) },
  small: { width: space(12), height: space(3) },
  line: { width: SPARKLINE.width, height: SPARKLINE.lineHeight },
});
