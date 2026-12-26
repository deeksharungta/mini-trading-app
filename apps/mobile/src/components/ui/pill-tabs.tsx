import { COLORS } from '@mini-trading/shared/client';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { cubicBezier } from 'react-native-reanimated';
import { useTransitionTime } from '@/hooks/use-transition-time';
import { PILL_COLOR, RADII, SMOOTH_CURVE, space } from '@/theme';
import { Tappable } from './tappable';
import { Text } from './text';

const TIMING = { transitionTimingFunction: cubicBezier(...SMOOTH_CURVE) } as const;
const SLIDE = { transitionProperty: 'transform', ...TIMING } as const;
const COLOR_FADE = { transitionProperty: 'color', ...TIMING } as const;
const AnimatedText = Animated.createAnimatedComponent(Text);

interface PillTabsProps<Option extends string> {
  options: readonly Option[];
  selected: Option;
  onSelect: (option: Option) => void;
  // What a screen reader says, for an option that is only letters and numbers.
  label?: (option: Option) => string;
  style?: StyleProp<ViewStyle>;
}

export function PillTabs<Option extends string>({
  options,
  selected,
  onSelect,
  label,
  style,
}: PillTabsProps<Option>) {
  const width = 100 / options.length;
  const transitionDuration = useTransitionTime(350);
  return (
    <View style={[styles.tabs, style]}>
      <Animated.View
        style={[
          styles.mark,
          SLIDE,
          {
            transitionDuration,
            width: `${width}%`,
            transform: [{ translateX: `${options.indexOf(selected) * 100}%` }],
          },
        ]}
      >
        <View style={styles.pill} />
      </Animated.View>
      {options.map((option) => (
        <Tappable
          key={option}
          accessibilityRole="button"
          accessibilityLabel={label?.(option)}
          accessibilityState={{ selected: option === selected }}
          onPress={() => onSelect(option)}
          style={styles.tab}
        >
          <AnimatedText
            font="semibold"
            numberOfLines={1}
            style={[
              COLOR_FADE,
              { transitionDuration, color: option === selected ? COLORS.brand : COLORS.muted },
            ]}
          >
            {option}
          </AnimatedText>
        </Tappable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: { flexDirection: 'row' },
  mark: { position: 'absolute', top: 0, bottom: 0, justifyContent: 'center' },
  pill: {
    height: space(9.5),
    marginHorizontal: space(1),
    borderRadius: RADII.round,
    backgroundColor: PILL_COLOR,
  },
  tab: { flex: 1, minHeight: space(11), alignItems: 'center', justifyContent: 'center' },
});
