import { COLORS, usePriceStatus, type PriceStatus as Status } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/shared/text';
import { useAnnounce } from '@/hooks/use-announce';
import { RADII, space } from '@/theme';

const DOT_COLORS: Record<Status, string> = {
  live: COLORS.gain,
  simulated: COLORS.muted,
  connecting: COLORS.star,
  reconnecting: COLORS.star,
};

export function PriceStatus() {
  const { status, label } = usePriceStatus();
  useAnnounce(label);
  const backgroundColor = DOT_COLORS[status];
  return (
    <View accessible style={styles.status}>
      <View style={styles.dotArea}>
        <View style={[StyleSheet.absoluteFill, styles.ring, { backgroundColor }]} />
        <View style={[styles.dot, { backgroundColor }]} />
      </View>
      <Text size="small" color={COLORS.muted} numberOfLines={1} style={styles.label}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  status: { flexShrink: 1, flexDirection: 'row', alignItems: 'center', gap: space(1.5) },
  label: { flexShrink: 1 },
  dotArea: { padding: space(0.75) },
  dot: { width: space(2), height: space(2), borderRadius: RADII.round },
  ring: { borderRadius: RADII.round, opacity: 0.15 },
});
