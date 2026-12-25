import type { Stock } from '@mini-trading/shared';
import {
  COLORS,
  useStockFacts,
  type Change,
  type Fact,
  type StockFacts as Facts,
} from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { OptionalChange } from '@/components/shared/percent-change';
import { SectionTitle } from '@/components/ui/section-title';
import { Skeleton } from '@/components/ui/skeleton';
import { Text } from '@/components/ui/text';
import { useTextScale } from '@/hooks/use-text-scale';
import { DIRECTION_COLORS, RADII, SCREEN_MARGIN, space } from '@/theme';
import { StockNews } from './stock-news';

export function StockFacts({ stock }: { stock: Stock }) {
  const { description, companyFacts, numbers, areNumbersLoading, bars, news } =
    useStockFacts(stock);
  return (
    <View style={styles.facts}>
      {description && (
        <View>
          <SectionTitle title="About" />
          <Text size="link" color={COLORS.muted} style={styles.description}>
            {description}
          </Text>
          <View style={styles.company}>
            <FactGrid facts={companyFacts} />
          </View>
        </View>
      )}
      <View>
        <SectionTitle title="Key numbers" />
        <FactGrid facts={numbers} isLoading={areNumbersLoading} />
      </View>
      <View>
        <SectionTitle title="Performance" />
        <Performance bars={bars} />
      </View>
      {news.length > 0 && (
        <View>
          <SectionTitle title="News" />
          <StockNews symbol={stock.symbol} news={news} />
        </View>
      )}
    </View>
  );
}

function FactGrid({ facts, isLoading }: { facts: Fact[]; isLoading?: boolean }) {
  return (
    <View style={styles.numbers}>
      {facts.map(({ label, value, isWord }) => (
        <View key={label} accessible style={styles.number}>
          <Text color={COLORS.muted}>{label}</Text>
          {!value && isLoading ? (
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

function Performance({ bars }: Pick<Facts, 'bars'>) {
  const labelWidth = space(24) * useTextScale();
  return bars.map(({ period, label, text, change, share, isPending }) => (
    <View key={period} accessible accessibilityLabel={`${label}: ${text}`} style={styles.row}>
      <Text size="row" color={COLORS.muted} style={{ width: labelWidth }}>
        {label}
      </Text>
      <View style={styles.bars}>
        {change && <Bar change={change} share={share} />}
        <View style={styles.middle} />
      </View>
      <View style={styles.change}>
        <OptionalChange change={change} isLoading={isPending} />
      </View>
    </View>
  ));
}

// Rises go right from the middle and falls go left.
function Bar({ change, share }: { change: Change; share: number }) {
  const side = change.direction === 'down' ? 'right' : 'left';
  const backgroundColor = DIRECTION_COLORS[change.direction];
  return <View style={[styles.bar, { [side]: '50%', width: `${share * 50}%`, backgroundColor }]} />;
}

const styles = StyleSheet.create({
  facts: { gap: space(6), marginTop: space(2), marginHorizontal: SCREEN_MARGIN },
  description: { lineHeight: space(6) },
  company: { marginTop: space(4) },
  numbers: { flexDirection: 'row', flexWrap: 'wrap', rowGap: space(4.5), paddingTop: space(1) },
  number: { width: '50%', gap: space(0.5), paddingRight: space(2) },
  // Equal-width digits keep live prices still, but look too spread out next to a word.
  value: { fontVariant: ['lining-nums', 'proportional-nums'] },
  row: { minHeight: space(9), flexDirection: 'row', alignItems: 'center', gap: space(3) },
  bars: {
    flex: 1,
    height: space(2),
    borderRadius: RADII.round,
    backgroundColor: COLORS.line,
  },
  middle: {
    position: 'absolute',
    left: '50%',
    width: 2,
    marginLeft: -1,
    height: '100%',
    backgroundColor: COLORS.card,
  },
  bar: { position: 'absolute', minWidth: space(1), height: '100%', borderRadius: RADII.round },
  change: { minWidth: space(18), alignItems: 'flex-end' },
});
