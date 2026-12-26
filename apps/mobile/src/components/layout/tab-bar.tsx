import { COLORS, TAB_ICONS, type TabName } from '@mini-trading/shared/client';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { StyleSheet, View } from 'react-native';
import Animated, { cubicBezier } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { Tappable } from '@/components/ui/tappable';
import { Text } from '@/components/ui/text';
import { useTabBarSpace } from '@/hooks/use-space';
import { useTransitionTime } from '@/hooks/use-transition-time';
import {
  FLOATING_SHADOW,
  ICON_SIZE,
  RADII,
  SCREEN_MARGIN,
  SMOOTH_CURVE,
  space,
  TAB_BAR_HEIGHT,
} from '@/theme';

const SLIDE = {
  transitionProperty: 'transform',
  transitionTimingFunction: cubicBezier(...SMOOTH_CURVE),
} as const;
const HAS_GLASS = isLiquidGlassAvailable();

export function TabBar({ state, navigation }: BottomTabBarProps) {
  const { bottom } = useTabBarSpace();
  const transitionDuration = useTransitionTime(250);
  const width = 100 / state.routes.length;
  function open(name: string, key: string, isActive: boolean) {
    const event = navigation.emit({ type: 'tabPress', target: key, canPreventDefault: true });
    if (isActive || event.defaultPrevented) return;
    navigation.navigate(name);
  }
  return (
    <GlassView style={[styles.bar, !HAS_GLASS && styles.white, { bottom }]}>
      <View accessibilityRole="tablist" style={styles.tabs}>
        <Animated.View
          style={[
            styles.mark,
            SLIDE,
            {
              transitionDuration,
              width: `${width}%`,
              transform: [{ translateX: `${state.index * 100}%` }],
            },
          ]}
        />
        {state.routes.map(({ key, name }, index) => {
          const isActive = index === state.index;
          const color = isActive ? COLORS.brand : COLORS.muted;
          return (
            <Tappable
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
            </Tappable>
          );
        })}
      </View>
    </GlassView>
  );
}

interface TabIconProps {
  name: TabName;
  color: string;
  isActive: boolean;
}

function TabIcon({ name, color, isActive }: TabIconProps) {
  const { outline, solid } = TAB_ICONS[name];
  const isFilled = isActive && solid !== null;
  return (
    <Svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24">
      <Path
        d={isFilled ? solid : outline}
        fill={isFilled ? color : 'none'}
        stroke={color}
        strokeWidth={isActive && !isFilled ? 2.9 : 1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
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
