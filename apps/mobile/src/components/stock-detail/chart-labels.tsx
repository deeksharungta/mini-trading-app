import { COLORS, formatNumber, type PriceLabel } from '@mini-trading/shared/client';
import { StyleSheet, Text } from 'react-native';
import type { ChartOverlayContext } from 'react-native-livechart';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { FONT_SIZES, FONTS, space } from '@/theme';

const FADE = { duration: 200 };

interface ChartLabelsProps {
  scale: ChartOverlayContext['scale'];
  labels: PriceLabel[];
  isZooming: boolean;
}

export function ChartLabels({ scale, labels, isZooming }: ChartLabelsProps) {
  const pricesFade = useAnimatedStyle(() => ({ opacity: withTiming(isZooming ? 0 : 1, FADE) }));
  const coverFade = useAnimatedStyle(() => ({ opacity: withTiming(isZooming ? 1 : 0, FADE) }));
  const prices = useAnimatedStyle(() => {
    const { top, bottom } = scale.get().plot;
    // The chart has no size on its first frame.
    return { top, height: bottom - top, display: bottom > top ? 'flex' : 'none' };
  });
  const cover = useAnimatedStyle(() => ({ top: scale.get().plot.bottom + 1 }));
  return (
    <>
      <Animated.View aria-hidden style={[styles.prices, prices, pricesFade]}>
        {labels.map(({ price, position }) => (
          // The chart's other text doesn't grow with the phone's text size either.
          <Text
            key={price}
            allowFontScaling={false}
            style={[styles.price, { top: `${position * 100}%` }]}
          >
            {formatNumber(price)}
          </Text>
        ))}
      </Animated.View>
      {/* The library can't fade its time labels, so this covers them while a zoom moves them. */}
      <Animated.View style={[styles.cover, cover, coverFade]} />
    </>
  );
}

const styles = StyleSheet.create({
  prices: { position: 'absolute', left: 0, right: space(3.5), pointerEvents: 'none' },
  price: {
    position: 'absolute',
    right: 0,
    transform: [{ translateY: '-50%' }],
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.tab,
    color: COLORS.muted,
  },
  cover: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.card,
    pointerEvents: 'none',
  },
});
