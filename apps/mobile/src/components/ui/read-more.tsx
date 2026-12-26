import { COLORS, splitText } from '@mini-trading/shared/client';
import { useRef, useState } from 'react';
import { StyleSheet, type HostInstance, type LayoutChangeEvent } from 'react-native';
import Animated, { cubicBezier } from 'react-native-reanimated';
import { useTransitionTime } from '@/hooks/use-transition-time';
import { tapLightly } from '@/lib/haptics';
import { SMOOTH_CURVE, space } from '@/theme';
import { Text } from './text';

const UNFOLD = {
  overflow: 'hidden',
  transitionProperty: 'height',
  transitionTimingFunction: cubicBezier(...SMOOTH_CURVE),
} as const;

export interface ReadMoreProps {
  text: string;
  onOpen: (view: HostInstance, height: number) => void;
}

export function ReadMore({ text, onOpen }: ReadMoreProps) {
  const viewRef = useRef<HostInstance>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [height, setHeight] = useState<number>();
  const transitionDuration = useTransitionTime(400);
  const { start, rest } = splitText(text);

  const toggle = () => {
    tapLightly();
    setIsOpen(!isOpen);
  };

  const measure = ({ nativeEvent }: LayoutChangeEvent) => {
    setHeight(nativeEvent.layout.height);
    // The view is still growing, so it goes with the height it will have.
    if (isOpen && viewRef.current) onOpen(viewRef.current, nativeEvent.layout.height);
  };

  return (
    <Animated.View ref={viewRef} style={[UNFOLD, { height, transitionDuration }]}>
      <Text
        size="link"
        color={COLORS.muted}
        // The words are too small to tap easily, so the whole text can be tapped.
        onPress={rest ? toggle : undefined}
        suppressHighlighting
        onLayout={measure}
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
