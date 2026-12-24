import { PERIODS } from '@mini-trading/shared';
import { COLORS, usePeriod, type Direction } from '@mini-trading/shared/client';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { cubicBezier, Easing, LinearTransition } from 'react-native-reanimated';
import { Text } from '@/components/shared/text';
import { DIRECTION_COLORS, RADII, space } from '@/theme';

const WIDTH = 100 / PERIODS.length;
const TIME = 350;
// The same curve as the website.
const CURVE = [0.23, 1, 0.32, 1] as const;
const SLIDE = LinearTransition.duration(TIME).easing(Easing.bezier(...CURVE));
const FADE = {
  transitionDuration: TIME,
  transitionTimingFunction: cubicBezier(...CURVE),
};
const AnimatedText = Animated.createAnimatedComponent(Text);

export function PeriodSwitcher({ direction }: { direction: Direction }) {
  const color = DIRECTION_COLORS[direction];
  const { period, setPeriod } = usePeriod();
  return (
    <View style={styles.track}>
      <View style={styles.periods}>
        <Animated.View
          layout={SLIDE}
          style={[styles.highlight, { left: `${PERIODS.indexOf(period) * WIDTH}%` }]}
        >
          <Animated.View
            style={[
              styles.box,
              FADE,
              { transitionProperty: 'backgroundColor', backgroundColor: color },
            ]}
          />
        </Animated.View>
        {PERIODS.map((option) => (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityLabel={`${option} chart`}
            accessibilityState={{ selected: option === period }}
            onPress={() => setPeriod(option)}
            style={styles.period}
          >
            <AnimatedText
              size="label"
              font="semibold"
              style={[
                FADE,
                { transitionProperty: 'color', color: option === period ? COLORS.card : color },
              ]}
            >
              {option}
            </AnimatedText>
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
  },
  periods: { flexDirection: 'row' },
  highlight: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: `${WIDTH}%`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    width: space(13),
    height: space(9),
    borderRadius: RADII.button,
  },
  period: {
    flex: 1,
    minHeight: space(11),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
