import type { Stock } from '@mini-trading/shared';
import type { OpenedFrom } from '@mini-trading/shared/client';
import { memo, type ReactElement } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';
import { useStockSummary } from '@/hooks/use-stock-summary';
import { LARGE_LOGO_SIZE, SCREEN_MARGIN, space } from '@/theme';
import { OptionalChange } from './price';
import { StockLink } from './stock-link';
import { StockLogo } from './stock-logo';

interface StockStripProps {
  title: string;
  stocks?: Stock[];
  from: OpenedFrom;
  text: 'name' | 'symbol';
  empty?: ReactElement;
}

export function StockStrip({ title, stocks, from, text, empty }: StockStripProps) {
  return (
    <FlatList
      horizontal
      accessibilityLabel={title}
      data={stocks}
      keyExtractor={(stock) => stock.symbol}
      renderItem={({ item }) => <StripItem stock={item} from={from} text={text} />}
      ListEmptyComponent={empty}
      showsHorizontalScrollIndicator={false}
      // iOS scrolls a screen to the top on a status bar tap only if one list allows it.
      scrollsToTop={false}
      style={styles.strip}
      contentContainerStyle={styles.content}
    />
  );
}

interface StripItemProps {
  stock: Stock;
  from: OpenedFrom;
  text: 'name' | 'symbol';
}

const StripItem = memo(function StripItem({ stock, from, text }: StripItemProps) {
  const { change, label } = useStockSummary(stock);
  return (
    <StockLink
      symbol={stock.symbol}
      label={label}
      from={from}
      style={[stripStyles.item, stripStyles[text]]}
    >
      <StockLogo symbol={stock.symbol} size={LARGE_LOGO_SIZE} />
      <Text font="semibold" numberOfLines={1} style={stripStyles.text}>
        {stock[text]}
      </Text>
      <OptionalChange change={change} />
    </StockLink>
  );
});

export const stripStyles = StyleSheet.create({
  item: { alignItems: 'center', gap: space(0.5), paddingHorizontal: space(0.5) },
  name: { width: space(23) },
  symbol: { width: space(18.5) },
  text: { marginTop: space(2) },
});

const styles = StyleSheet.create({
  // The logos scroll to the edges of the screen, past the list's side margins.
  strip: { marginHorizontal: -SCREEN_MARGIN },
  // Each logo is centred in a wider item, so less space here lines the first one up with the page.
  content: { paddingHorizontal: space(2.5) },
});
