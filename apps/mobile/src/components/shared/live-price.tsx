import { usePriceDigits } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { ChangedDigit } from './changed-digit';
import { Text, type TextSize } from './text';

export function LivePrice({ price, size = 'row' }: { price: number; size?: TextSize }) {
  const digits = usePriceDigits(price);
  return (
    <View style={styles.price}>
      {digits.map(({ digit, flash }, index) =>
        flash ? (
          // A new key for a new digit restarts the animation.
          <ChangedDigit key={`${index}${digit}`} digit={digit} flash={flash} size={size} />
        ) : (
          <Text key={index} size={size} font="semibold">
            {digit}
          </Text>
        ),
      )}
    </View>
  );
}

const styles = StyleSheet.create({ price: { flexDirection: 'row' } });
