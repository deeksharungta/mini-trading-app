import {
  COLORS,
  formatPercent,
  PERIOD_INFO,
  type Change,
  type usePerformance,
} from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { OptionalChange } from '@/components/shared/optional-change';
import { Text } from '@/components/shared/text';
import { DIRECTION_COLORS, RADII, space } from '@/theme';

type Changes = ReturnType<typeof usePerformance>['changes'];

// Square roots keep a small change visible next to a five-year one.
const sizeOf = (change?: Change) => Math.sqrt(Math.abs(change?.percent ?? 0));

export function Performance({ changes }: { changes: Changes }) {
  const largest = Math.max(...changes.map(({ change }) => sizeOf(change)));
  return changes.map(({ period, change, isPending }, index) => {
    const { label } = PERIOD_INFO[period];
    const missing = isPending ? 'loading' : 'not available';
    const value = change ? `${change.direction} ${formatPercent(change.percent)}` : missing;
    return (
      <View
        key={period}
        accessible
        accessibilityLabel={`${label}: ${value}`}
        style={[styles.row, index > 0 && styles.divider]}
      >
        <Text size="row" color={COLORS.muted} style={styles.label}>
          {label[0]!.toUpperCase() + label.slice(1)}
        </Text>
        <View style={styles.bars}>
          <View style={styles.middle} />
          {change && <Bar change={change} share={sizeOf(change) / largest || 0} />}
        </View>
        <View style={styles.change}>
          <OptionalChange change={change} isLoading={isPending} />
        </View>
      </View>
    );
  });
}

// Rises go right from the middle and falls go left.
function Bar({ change, share }: { change: Change; share: number }) {
  const side = change.direction === 'down' ? 'right' : 'left';
  const backgroundColor = DIRECTION_COLORS[change.direction];
  return <View style={[styles.bar, { [side]: '50%', width: `${share * 50}%`, backgroundColor }]} />;
}

const styles = StyleSheet.create({
  row: { minHeight: space(12), flexDirection: 'row', alignItems: 'center', gap: space(3) },
  divider: { borderTopWidth: 1, borderTopColor: COLORS.line },
  label: { width: space(26) },
  bars: { flex: 1, height: space(5), justifyContent: 'center' },
  middle: {
    position: 'absolute',
    left: '50%',
    width: 1,
    height: '100%',
    backgroundColor: COLORS.line,
  },
  bar: { position: 'absolute', minWidth: space(1), height: space(2), borderRadius: RADII.round },
  change: { minWidth: space(18), alignItems: 'flex-end' },
});
