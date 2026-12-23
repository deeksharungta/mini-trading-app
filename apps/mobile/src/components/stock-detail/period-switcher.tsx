import { PERIODS } from '@mini-trading/shared';
import { COLORS, usePeriod } from '@mini-trading/shared/client';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { LinearTransition } from 'react-native-reanimated';
import { Text } from '@/components/shared/text';
import { EASE_OUT, RADII, space } from '@/theme';

const WIDTH = 100 / PERIODS.length;
const SLIDE = LinearTransition.duration(300).easing(EASE_OUT);

export function PeriodSwitcher() {
  const { period, setPeriod } = usePeriod();
  return (
    <View style={styles.track}>
      <View style={styles.periods}>
        <Animated.View
          layout={SLIDE}
          style={[styles.highlight, { left: `${PERIODS.indexOf(period) * WIDTH}%` }]}
        />
        {PERIODS.map((option) => (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityLabel={`${option} chart`}
            accessibilityState={{ selected: option === period }}
            onPress={() => setPeriod(option)}
            style={styles.period}
          >
            <Text
              size="label"
              font="semibold"
              color={option === period ? COLORS.card : COLORS.muted}
            >
              {option}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    marginHorizontal: space(3),
    padding: space(1),
    borderRadius: RADII.card,
    backgroundColor: COLORS.tint,
  },
  periods: { flexDirection: 'row' },
  highlight: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: `${WIDTH}%`,
    borderRadius: RADII.input,
    backgroundColor: COLORS.brand,
  },
  period: {
    flex: 1,
    minHeight: space(11),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
