import { COLORS, type Change, type StockFacts } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { OptionalChange } from '@/components/shared/optional-change';
import { Text } from '@/components/shared/text';
import { useTextScale } from '@/hooks/use-text-scale';
import { DIRECTION_COLORS, RADII, space } from '@/theme';

export function Performance({ bars }: Pick<StockFacts, 'bars'>) {
  const labelWidth = space(24) * useTextScale();
  return bars.map(({ period, label, text, change, share, isPending }) => (
    <View key={period} accessible accessibilityLabel={`${label}: ${text}`} style={styles.row}>
      <Text size="row" color={COLORS.muted} style={{ width: labelWidth }}>
        {label}
      </Text>
      <View style={styles.bars}>
        {change && <Bar change={change} share={share} />}
        <View style={styles.middle} />
      </View>
      <View style={styles.change}>
        <OptionalChange change={change} isLoading={isPending} />
      </View>
    </View>
  ));
}

// Rises go right from the middle and falls go left.
function Bar({ change, share }: { change: Change; share: number }) {
  const side = change.direction === 'down' ? 'right' : 'left';
  const backgroundColor = DIRECTION_COLORS[change.direction];
  return <View style={[styles.bar, { [side]: '50%', width: `${share * 50}%`, backgroundColor }]} />;
}

const styles = StyleSheet.create({
  row: { minHeight: space(9), flexDirection: 'row', alignItems: 'center', gap: space(3) },
  bars: {
    flex: 1,
    height: space(2),
    borderRadius: RADII.round,
    backgroundColor: COLORS.line,
  },
  middle: {
    position: 'absolute',
    left: '50%',
    width: 2,
    marginLeft: -1,
    height: '100%',
    backgroundColor: COLORS.card,
  },
  bar: { position: 'absolute', minWidth: space(1), height: '100%', borderRadius: RADII.round },
  change: { minWidth: space(18), alignItems: 'flex-end' },
});
