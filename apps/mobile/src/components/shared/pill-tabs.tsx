import { COLORS } from '@mini-trading/shared/client';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { cubicBezier, LinearTransition } from 'react-native-reanimated';
import { tapLightly } from '@/lib/haptics';
import { PILL_COLOR, RADII, SMOOTH, SMOOTH_CURVE, space } from '@/theme';
import { Text } from './text';

const TIME = 350;
const SLIDE = LinearTransition.duration(TIME).easing(SMOOTH);
const COLOR_FADE = {
  transitionProperty: 'color',
  transitionDuration: TIME,
  transitionTimingFunction: cubicBezier(...SMOOTH_CURVE),
} as const;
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
  function choose(option: Option) {
    if (option !== selected) tapLightly();
    onSelect(option);
  }
  return (
    <View style={[styles.tabs, style]}>
      <Animated.View
        layout={SLIDE}
        style={[styles.mark, { width: `${width}%`, left: `${options.indexOf(selected) * width}%` }]}
      >
        <View style={styles.pill} />
      </Animated.View>
      {options.map((option) => (
        <Pressable
          key={option}
          accessibilityRole="button"
          accessibilityLabel={label?.(option)}
          accessibilityState={{ selected: option === selected }}
          onPress={() => choose(option)}
          style={styles.tab}
        >
          <AnimatedText
            font="semibold"
            numberOfLines={1}
            style={[COLOR_FADE, { color: option === selected ? COLORS.brand : COLORS.muted }]}
          >
            {option}
          </AnimatedText>
        </Pressable>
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
