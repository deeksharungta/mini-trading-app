import type { Period } from '@mini-trading/shared';
import {
  COLORS,
  formatNumber,
  formatTime,
  PERIOD_INFO,
  positionIn,
  type PriceLabel,
  type TimeLabel,
} from '@mini-trading/shared/client';
import { StyleSheet, Text } from 'react-native';
import type { ChartOverlayContext } from 'react-native-livechart';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { FONT_SIZES, FONTS, space } from '@/theme';

const FADE = { duration: 200 };

interface ChartLabelsProps {
  scale: ChartOverlayContext['scale'];
  prices: PriceLabel[];
  times: TimeLabel[];
  period: Period;
  // The empty part of the chart after the live price, from 0 to 1.
  endSpace: number;
  isZooming: boolean;
}

export function ChartLabels({
  scale,
  prices,
  times,
  period,
  endSpace,
  isZooming,
}: ChartLabelsProps) {
  const fade = useAnimatedStyle(() => ({ opacity: withTiming(isZooming ? 0 : 1, FADE) }));
  const pricesPlace = useAnimatedStyle(() => {
    const { top, bottom } = scale.get().plot;
    // The chart has no size on its first frame.
    return { top, height: bottom - top, display: bottom > top ? 'flex' : 'none' };
  });
  const timesPlace = useAnimatedStyle(() => {
    const { left, right, bottom } = scale.get().plot;
    return { left, top: bottom, width: (right - left) * (1 - endSpace) };
  });
  return (
    <>
      <Animated.View style={[styles.edge, pricesPlace]} />
      <Animated.View aria-hidden style={[styles.prices, pricesPlace, fade]}>
        {prices.map((label) => (
          <PriceText key={label.price} {...label} scale={scale} isZooming={isZooming} />
        ))}
      </Animated.View>
      <Animated.View aria-hidden style={[styles.times, timesPlace, fade]}>
        {times.map(({ time, position }) => (
          <Text
            key={time}
            allowFontScaling={false}
            style={[styles.label, styles.time, { left: `${position * 100}%` }]}
          >
            {formatTime(time, PERIOD_INFO[period].axisTime)}
          </Text>
        ))}
      </Animated.View>
    </>
  );
}

function PriceText({
  price,
  position,
  isShown,
  scale,
  isZooming,
}: PriceLabel & Pick<ChartLabelsProps, 'scale' | 'isZooming'>) {
  // The chart eases to a new height, and the labels move with it.
  const place = useAnimatedStyle(() => ({
    top: `${(isZooming ? position : positionIn(scale.get(), price)) * 100}%`,
    opacity: withTiming(isShown ? 1 : 0, FADE),
  }));
  return (
    // The chart's other text doesn't grow with the phone's text size either.
    <Animated.Text allowFontScaling={false} style={[styles.label, styles.price, place]}>
      {formatNumber(price)}
    </Animated.Text>
  );
}

const styles = StyleSheet.create({
  // The library only fades the colour under the line, so this fades the line too.
  edge: {
    position: 'absolute',
    left: 0,
    width: space(10),
    backgroundImage: `linear-gradient(to right, ${COLORS.card}, ${COLORS.card}00)`,
    pointerEvents: 'none',
  },
  prices: { position: 'absolute', left: 0, right: space(3.5), pointerEvents: 'none' },
  times: { position: 'absolute', pointerEvents: 'none' },
  price: { right: 0, transform: [{ translateY: '-50%' }] },
  time: { top: space(2), transform: [{ translateX: '-50%' }] },
  label: {
    position: 'absolute',
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.tab,
    color: `${COLORS.ink}66`,
  },
});
