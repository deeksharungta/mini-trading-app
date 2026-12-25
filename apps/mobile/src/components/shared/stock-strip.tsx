import type { Stock } from '@mini-trading/shared';
import type { ReactElement } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { SCREEN_MARGIN, space } from '@/theme';
import { StripItem } from './strip-item';

interface StockStripProps {
  title: string;
  stocks?: Stock[];
  text: 'name' | 'symbol';
  empty?: ReactElement;
}

// Logos that scroll sideways.
export function StockStrip({ title, stocks, text, empty }: StockStripProps) {
  return (
    <FlatList
      horizontal
      accessibilityLabel={title}
      data={stocks}
      keyExtractor={(stock) => stock.symbol}
      renderItem={({ item }) => <StripItem stock={item} text={text} />}
      ListEmptyComponent={empty}
      showsHorizontalScrollIndicator={false}
      // iOS scrolls a screen to the top on a status bar tap only if one list allows it.
      scrollsToTop={false}
      style={styles.strip}
      contentContainerStyle={styles.content}
    />
  );
}

const styles = StyleSheet.create({
  // The logos scroll to the edges of the screen, past the list's side margins.
  strip: { marginHorizontal: -SCREEN_MARGIN },
  // Each logo is centred in a wider item, so less space here lines the first one up with the page.
  content: { paddingHorizontal: space(2.5) },
});
