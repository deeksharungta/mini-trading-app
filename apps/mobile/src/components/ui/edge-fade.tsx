import { COLORS } from '@mini-trading/shared/client';
import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { space } from '@/theme';

const FADE = { transitionProperty: 'opacity', transitionDuration: 200 } as const;

interface EdgeFadeProps {
  side: 'left' | 'right';
  isShown: boolean;
}

// Softens the side of a list that has more to scroll to.
export function EdgeFade({ side, isShown }: EdgeFadeProps) {
  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.fade, styles[side], FADE, { opacity: isShown ? 1 : 0 }]}
    >
      <Svg width="100%" height="100%">
        <Defs>
          <LinearGradient id="edge" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor={COLORS.card} stopOpacity={1} />
            <Stop offset="1" stopColor={COLORS.card} stopOpacity={0} />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#edge)" />
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  fade: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: space(10),
  },
  left: { left: 0 },
  right: { right: 0, transform: [{ scaleX: -1 }] },
});
