import { ARROWS, COLORS, formatPercent, type Change } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Skeleton } from '@/components/ui/skeleton';
import { Text, type TextSize } from '@/components/ui/text';
import { DIRECTION_COLORS, space } from '@/theme';

interface PercentChangeProps {
  change: Change;
  size?: TextSize;
}

export function PercentChange({ change, size = 'label' }: PercentChangeProps) {
  const { direction, percent } = change;
  const color = DIRECTION_COLORS[direction];
  return (
    <View style={styles.change}>
      {direction !== 'flat' && (
        <Svg width={space(2)} height={space(1.75)} viewBox="0 0 8 7">
          <Path d={ARROWS[direction]} fill={color} />
        </Svg>
      )}
      <Text
        size={size}
        font="medium"
        color={color}
        numberOfLines={1}
        adjustsFontSizeToFit
        style={styles.percent}
      >
        {formatPercent(percent)}
      </Text>
    </View>
  );
}

// The change for a period that may still be loading, or may have failed.
export function OptionalChange({ change, isLoading }: { change?: Change; isLoading?: boolean }) {
  if (change) return <PercentChange change={change} />;
  if (isLoading) return <Skeleton width={space(12)} height={space(4)} />;
  return <Text color={COLORS.muted}>–</Text>;
}

const styles = StyleSheet.create({
  change: { flexDirection: 'row', alignItems: 'center', gap: space(1) },
  percent: { flexShrink: 1 },
});
