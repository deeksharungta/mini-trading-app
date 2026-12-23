import { COLORS, useWatched } from '@mini-trading/shared/client';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { Keyframe } from 'react-native-reanimated';
import { Icon } from '@/components/shared/icon';
import { PressScale } from '@/components/shared/press-scale';
import { RADII, space, starPop } from '@/theme';

const SPARKS = ['0deg', '60deg', '120deg', '180deg', '240deg', '300deg'].map((rotate) => ({
  rotate,
  fly: new Keyframe({
    0: { opacity: 1, transform: [{ rotate }, { translateY: -space(2) }, { scale: 1 }] },
    100: { opacity: 0, transform: [{ rotate }, { translateY: -space(5.5) }, { scale: 0.2 }] },
  }).duration(500),
}));

export function StarButton({ symbol }: { symbol: string }) {
  const { isWatched, toggle } = useWatched(symbol);
  const [isNew, setIsNew] = useState(false);

  function press() {
    toggle();
    setIsNew(!isWatched);
  }

  return (
    <PressScale
      accessibilityLabel={isWatched ? 'Remove from watchlist' : 'Add to watchlist'}
      scaleTo={0.9}
      onPress={press}
      style={[styles.button, isWatched && styles.watched]}
    >
      {/* A new key restarts the animation. */}
      <Animated.View key={String(isWatched)} entering={isNew ? starPop() : undefined}>
        <Icon
          name="star"
          color={isWatched ? COLORS.starEdge : COLORS.brand}
          fill={isWatched ? COLORS.star : undefined}
        />
      </Animated.View>
      {isNew &&
        SPARKS.map(({ rotate, fly }) => (
          <Animated.View key={rotate} entering={fly} style={styles.spark} />
        ))}
    </PressScale>
  );
}

const styles = StyleSheet.create({
  button: {
    width: space(11),
    height: space(11),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: RADII.round,
    backgroundColor: COLORS.card,
  },
  watched: { borderColor: COLORS.star, backgroundColor: COLORS.starTint },
  spark: {
    position: 'absolute',
    width: space(1),
    height: space(1),
    borderRadius: RADII.round,
    backgroundColor: COLORS.star,
    opacity: 0,
  },
});
