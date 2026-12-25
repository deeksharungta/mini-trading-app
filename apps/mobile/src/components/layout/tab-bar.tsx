import { COLORS, type TabName } from '@mini-trading/shared/client';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { LinearTransition } from 'react-native-reanimated';
import { Text } from '@/components/shared/text';
import { useTabBarSpace } from '@/hooks/use-tab-bar-space';
import { tapLightly } from '@/lib/haptics';
import { FLOATING_SHADOW, RADII, SCREEN_MARGIN, SMOOTH, space, TAB_BAR_HEIGHT } from '@/theme';
import { TabIcon } from './tab-icon';

const SLIDE = LinearTransition.duration(250).easing(SMOOTH);
const HAS_GLASS = isLiquidGlassAvailable();

export function TabBar({ state, navigation }: BottomTabBarProps) {
  const { bottom } = useTabBarSpace();
  const width = 100 / state.routes.length;
  function open(name: string, key: string, isActive: boolean) {
    const event = navigation.emit({ type: 'tabPress', target: key, canPreventDefault: true });
    if (isActive || event.defaultPrevented) return;
    tapLightly();
    navigation.navigate(name);
  }
  return (
    <GlassView style={[styles.bar, !HAS_GLASS && styles.white, { bottom }]}>
      <View accessibilityRole="tablist" style={styles.tabs}>
        <Animated.View
          layout={SLIDE}
          style={[styles.mark, { width: `${width}%`, left: `${state.index * width}%` }]}
        />
        {state.routes.map(({ key, name }, index) => {
          const isActive = index === state.index;
          const color = isActive ? COLORS.brand : COLORS.muted;
          return (
            <Pressable
              key={key}
              accessibilityRole="tab"
              accessibilityLabel={name}
              accessibilityState={{ selected: isActive }}
              onPress={() => open(name, key, isActive)}
              style={styles.tab}
            >
              <TabIcon name={name as TabName} color={color} isActive={isActive} />
              {/* Large text doesn't fit in the bar. */}
              <Text
                allowFontScaling={false}
                size="tab"
                font={isActive ? 'semibold' : 'medium'}
                color={color}
              >
                {name}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </GlassView>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: SCREEN_MARGIN,
    right: SCREEN_MARGIN,
    height: TAB_BAR_HEIGHT,
    padding: space(1),
    borderRadius: RADII.round,
  },
  white: {
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.card,
    boxShadow: FLOATING_SHADOW,
  },
  tabs: { flex: 1, flexDirection: 'row' },
  mark: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    borderRadius: RADII.round,
    backgroundColor: `${COLORS.brand}14`,
  },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space(0.5) },
});
