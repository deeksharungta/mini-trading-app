import { COLORS, useWatched } from '@mini-trading/shared/client';
import { useState } from 'react';
import Animated from 'react-native-reanimated';
import { Icon } from '@/components/shared/icon';
import { tapFirmly, tapLightly } from '@/lib/haptics';
import { starAdd, starRemove } from '@/theme';
import { IconButton } from './icon-button';

export function StarButton({ symbol }: { symbol: string }) {
  const { isWatched, toggle } = useWatched(symbol);
  const [isPressed, setIsPressed] = useState(false);
  const change = isWatched ? starAdd() : starRemove();

  function press() {
    if (isWatched) tapLightly();
    else tapFirmly();
    toggle();
    setIsPressed(true);
  }

  return (
    <IconButton
      accessibilityLabel={isWatched ? 'Remove from watchlist' : 'Add to watchlist'}
      onPress={press}
    >
      {/* A new key restarts the animation. */}
      <Animated.View key={String(isWatched)} entering={isPressed ? change : undefined}>
        <Icon
          name="star"
          color={isWatched ? COLORS.starEdge : COLORS.brand}
          fill={isWatched ? COLORS.star : undefined}
        />
      </Animated.View>
    </IconButton>
  );
}
