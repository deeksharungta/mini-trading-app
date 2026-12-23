import type { Stock } from '@mini-trading/shared';
import { COLORS } from '@mini-trading/shared/client';
import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { LivePrice } from '@/components/shared/live-price';
import { PercentChange } from '@/components/shared/percent-change';
import { Sparkline } from '@/components/shared/sparkline';
import { StockLogo } from '@/components/shared/stock-logo';
import { Text } from '@/components/shared/text';
import { useStockSummary } from '@/hooks/use-stock-summary';
import { CARD_WIDTH, ENTER, RADII, space } from '@/theme';

export const WatchlistCard = memo(function WatchlistCard({ stock }: { stock: Stock }) {
  const { quote, change, label } = useStockSummary(stock);
  return (
    <Animated.View entering={ENTER} accessible accessibilityLabel={label} style={styles.card}>
      <View style={[styles.line, styles.top]}>
        <StockLogo symbol={stock.symbol} size={space(8)} />
        <Sparkline quote={quote} change={change} />
      </View>
      <Text font="semibold" numberOfLines={1}>
        {stock.name}
      </Text>
      <Text size="small" color={COLORS.muted}>
        {stock.symbol}
      </Text>
      <View style={[styles.line, styles.bottom]}>
        <LivePrice price={quote.price} size="body" />
        <PercentChange change={change} size="small" />
      </View>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    padding: space(3),
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: RADII.card,
    backgroundColor: COLORS.card,
  },
  line: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  top: { marginBottom: space(2.5) },
  bottom: { marginTop: space(2) },
});
