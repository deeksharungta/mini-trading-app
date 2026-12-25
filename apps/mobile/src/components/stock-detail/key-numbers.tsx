import { COLORS, type StockFacts } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { Skeleton } from '@/components/shared/skeleton';
import { Text } from '@/components/shared/text';
import { space } from '@/theme';

type KeyNumbersProps = Pick<StockFacts, 'numbers' | 'isYearLoading'>;

export function KeyNumbers({ numbers, isYearLoading }: KeyNumbersProps) {
  return (
    <View style={styles.numbers}>
      {numbers.map(({ label, value, isWord }) => (
        <View key={label} accessible style={styles.number}>
          <Text color={COLORS.muted}>{label}</Text>
          {!value && isYearLoading ? (
            <Skeleton width={space(20)} height={space(5.5)} />
          ) : (
            // A word looks heavier than digits of the same weight, so it is thinner.
            <Text
              size="heading"
              font={isWord ? 'medium' : 'semibold'}
              numberOfLines={1}
              // A cut word still reads fine, but a cut price looks like a different one.
              adjustsFontSizeToFit={!isWord}
              style={styles.value}
            >
              {value ?? '–'}
            </Text>
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  numbers: { flexDirection: 'row', flexWrap: 'wrap', rowGap: space(4.5), paddingTop: space(1) },
  number: { width: '50%', gap: space(0.5), paddingRight: space(2) },
  // Equal-width digits keep live prices still, but look too spread out next to a word.
  value: { fontVariant: ['lining-nums', 'proportional-nums'] },
});
