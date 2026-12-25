import { COLORS } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { RADII, space } from '@/theme';

const ROWS = [0, 1, 2];

// The rows that are missing, in grey.
export function WaitingRows() {
  return (
    <View aria-hidden style={styles.rows}>
      {ROWS.map((index) => (
        <Animated.View key={index} entering={FadeIn.duration(400).delay(index * 150)}>
          <View style={[styles.row, { opacity: 1 - index * 0.32 }]}>
            <View style={styles.logo} />
            <View style={styles.name}>
              <View style={[styles.line, { width: space(12) }]} />
              <View style={[styles.line, { width: space(7) }]} />
            </View>
            <View style={[styles.line, { width: space(7) }]} />
          </View>
        </Animated.View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  rows: { width: space(36), gap: space(3), marginBottom: space(4) },
  row: { flexDirection: 'row', alignItems: 'center', gap: space(3) },
  logo: {
    width: space(6),
    height: space(6),
    borderRadius: RADII.round,
    backgroundColor: COLORS.line,
  },
  name: { flex: 1, gap: space(1.5) },
  line: { height: space(1.5), borderRadius: RADII.round, backgroundColor: COLORS.line },
});
