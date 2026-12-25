import type { Quote } from '@mini-trading/shared';
import { COLORS, formatPrice, type LowAndHigh } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { Skeleton } from '@/components/shared/skeleton';
import { Text } from '@/components/shared/text';
import { space } from '@/theme';

interface KeyNumbersProps {
  quote: Quote;
  exchange: string;
  pastYear?: LowAndHigh;
  isYearLoading: boolean;
}

// A word looks heavier than digits of the same weight, so this one is thinner.
const WORD = 'Exchange';

export function KeyNumbers({ quote, exchange, pastYear, isYearLoading }: KeyNumbersProps) {
  const numbers = {
    'Previous close': formatPrice(quote.previousClose),
    [WORD]: exchange,
    "Today's high": formatPrice(quote.high),
    'Year high': pastYear && formatPrice(pastYear.high),
    "Today's low": formatPrice(quote.low),
    'Year low': pastYear && formatPrice(pastYear.low),
  };
  return (
    <View style={styles.numbers}>
      {Object.entries(numbers).map(([label, value]) => (
        <View key={label} accessible style={styles.number}>
          <Text color={COLORS.muted}>{label}</Text>
          {!value && isYearLoading ? (
            <Skeleton width={space(20)} height={space(5.5)} />
          ) : (
            <Text size="heading" font={label === WORD ? 'medium' : 'semibold'} style={styles.value}>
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
  number: { width: '50%', gap: space(0.5) },
  // Equal-width digits keep live prices still, but look too spread out next to a word.
  value: { fontVariant: ['lining-nums', 'proportional-nums'] },
});
