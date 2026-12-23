import { COLORS, formatPrice, usePriceDigits } from '@mini-trading/shared/client';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import { Text } from './text';

export function LivePrice({ price }: { price: number }) {
  const digits = usePriceDigits(price);
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.set(withSequence(withTiming(1, { duration: 0 }), withTiming(0, { duration: 700 })));
  }, [price, opacity]);

  return (
    <View>
      <Text size="row" font="semibold">
        {formatPrice(price)}
      </Text>
      {/* A copy on top, where only the changed digits have a colour. It fades out. */}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity }]}>
        <Text size="row">
          {digits.map(({ digit, flash }, index) => (
            <Text
              key={index}
              size="row"
              font="semibold"
              color={flash ? COLORS[flash] : 'transparent'}
            >
              {digit}
            </Text>
          ))}
        </Text>
      </Animated.View>
    </View>
  );
}
