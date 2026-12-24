import { COLORS, useWatched } from '@mini-trading/shared/client';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { Icon } from '@/components/shared/icon';
import { starAdd, starRemove } from '@/theme';
import { RoundButton } from './round-button';

export function StarButton({ symbol }: { symbol: string }) {
  const { isWatched, toggle } = useWatched(symbol);
  const [isPressed, setIsPressed] = useState(false);
  const change = isWatched ? starAdd() : starRemove();

  function press() {
    toggle();
    setIsPressed(true);
  }

  return (
    <RoundButton
      accessibilityLabel={isWatched ? 'Remove from watchlist' : 'Add to watchlist'}
      onPress={press}
      style={isWatched && styles.watched}
    >
      {/* A new key restarts the animation. */}
      <Animated.View key={String(isWatched)} entering={isPressed ? change : undefined}>
        <Icon
          name="star"
          color={isWatched ? COLORS.starEdge : COLORS.brand}
          fill={isWatched ? COLORS.star : undefined}
        />
      </Animated.View>
    </RoundButton>
  );
}

const styles = StyleSheet.create({
  watched: { borderColor: COLORS.star, backgroundColor: COLORS.starTint },
});
