import { COLORS, useWatched } from '@mini-trading/shared/client';
import { useState } from 'react';
import Animated, { css, useReducedMotion } from 'react-native-reanimated';
import { Icon } from '@/components/shared/icon';
import { PressScale } from '@/components/shared/press-scale';
import { RADII, space, starPop } from '@/theme';

const SPARKS = ['0deg', '60deg', '120deg', '180deg', '240deg', '300deg'].map((rotate) => ({
  rotate,
  fly: css.keyframes({
    from: { opacity: 1, transform: [{ rotate }, { translateY: -space(2) }, { scale: 1 }] },
    to: { opacity: 0, transform: [{ rotate }, { translateY: -space(5.5) }, { scale: 0.2 }] },
  }),
}));

export function StarButton({ symbol }: { symbol: string }) {
  const { isWatched, toggle } = useWatched(symbol);
  const [isNew, setIsNew] = useState(false);
  const hasLessMotion = useReducedMotion();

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
        !hasLessMotion &&
        SPARKS.map(({ rotate, fly }) => (
          <Animated.View key={rotate} style={[styles.spark, { animationName: fly }]} />
        ))}
    </PressScale>
  );
}

const styles = css.create({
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
    animationDuration: 500,
  },
});
