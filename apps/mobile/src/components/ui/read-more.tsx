import { COLORS, splitText } from '@mini-trading/shared/client';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { cubicBezier, useReducedMotion } from 'react-native-reanimated';
import { tapLightly } from '@/lib/haptics';
import { SMOOTH_CURVE, space } from '@/theme';
import { Text } from './text';

const UNFOLD = {
  overflow: 'hidden',
  transitionProperty: 'height',
  transitionTimingFunction: cubicBezier(...SMOOTH_CURVE),
} as const;

export function ReadMore({ text }: { text: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [height, setHeight] = useState<number>();
  const isMotionReduced = useReducedMotion();
  const { start, rest } = splitText(text);

  const toggle = () => {
    tapLightly();
    setIsOpen(!isOpen);
  };

  return (
    <Animated.View style={[UNFOLD, { height, transitionDuration: isMotionReduced ? 0 : 400 }]}>
      <Text
        size="link"
        color={COLORS.muted}
        // The words are too small to tap easily, so the whole text can be tapped.
        onPress={rest ? toggle : undefined}
        suppressHighlighting
        onLayout={({ nativeEvent }) => setHeight(nativeEvent.layout.height)}
        style={[styles.text, height !== undefined && styles.measured]}
      >
        {start}
        {isOpen && rest}
        {rest && (
          <>
            {isOpen ? ' ' : '… '}
            <Text
              size="link"
              font="semibold"
              color={COLORS.brand}
              accessibilityRole="button"
              accessibilityState={{ expanded: isOpen }}
            >
              {/* These spaces keep the two words on one line. */}
              {isOpen ? 'Read\u00a0less' : 'Read\u00a0more'}
            </Text>
          </>
        )}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  text: { lineHeight: space(6) },
  // Outside the layout, so it keeps its full height while the space around it grows.
  measured: { position: 'absolute', left: 0, right: 0 },
});
