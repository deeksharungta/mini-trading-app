import { COLORS, useWatched } from '@mini-trading/shared/client';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';
import { Icon } from '@/components/shared/icon';
import { starGrow } from '@/theme';
import { FloatingStars } from './floating-stars';
import { RoundButton } from './round-button';

export function StarButton({ symbol }: { symbol: string }) {
  const { isWatched, toggle } = useWatched(symbol);
  const [isNew, setIsNew] = useState(false);
  const hasLessMotion = useReducedMotion();

  function press() {
    toggle();
    setIsNew(!isWatched);
  }

  return (
    <RoundButton
      accessibilityLabel={isWatched ? 'Remove from watchlist' : 'Add to watchlist'}
      onPress={press}
      style={isWatched && styles.watched}
    >
      {/* A new key restarts the animation. */}
      <Animated.View key={String(isWatched)} entering={isNew ? starGrow() : undefined}>
        <Icon
          name="star"
          color={isWatched ? COLORS.starEdge : COLORS.brand}
          fill={isWatched ? COLORS.star : undefined}
        />
      </Animated.View>
      {isNew && !hasLessMotion && <FloatingStars />}
    </RoundButton>
  );
}

const styles = StyleSheet.create({
  watched: { borderColor: COLORS.star, backgroundColor: COLORS.starTint },
});
