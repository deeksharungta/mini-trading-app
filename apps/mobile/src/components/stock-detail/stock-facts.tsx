import { DESCRIPTIONS, type Stock } from '@mini-trading/shared';
import { COLORS, usePerformance, useQuote } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { SectionTitle } from '@/components/shared/section-title';
import { Text } from '@/components/shared/text';
import { SCREEN_MARGIN, space } from '@/theme';
import { KeyNumbers } from './key-numbers';
import { Performance } from './performance';

export function StockFacts({ stock }: { stock: Stock }) {
  const quote = useQuote(stock);
  const { changes, pastYear } = usePerformance(quote);
  const isYearLoading = changes.some(({ period, isPending }) => period === '1Y' && isPending);
  const description = DESCRIPTIONS[stock.symbol];
  return (
    <View style={styles.facts}>
      {description && (
        <View>
          <SectionTitle title="About" />
          <Text size="link" color={COLORS.muted} style={styles.description}>
            {description}
          </Text>
        </View>
      )}
      <View>
        <SectionTitle title="Key numbers" />
        <KeyNumbers
          quote={quote}
          exchange={stock.exchange}
          pastYear={pastYear}
          isYearLoading={isYearLoading}
        />
      </View>
      <View>
        <SectionTitle title="Performance" />
        <Performance changes={changes} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  facts: { gap: space(6), marginTop: space(2), marginHorizontal: SCREEN_MARGIN },
  description: { lineHeight: space(6) },
});
