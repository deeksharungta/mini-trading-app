import type { Stock } from '@mini-trading/shared';
import { useStocks } from '@mini-trading/shared/client';
import type { ReactElement } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { LayoutAnimationConfig } from 'react-native-reanimated';
import { useTabBarSpace } from '@/hooks/use-tab-bar-space';
import { SCREEN_MARGIN } from '@/theme';
import { Footer } from './footer';
import { FIRST_ROWS, ListSkeleton } from './list-skeleton';
import { LoadError } from './load-error';
import { WaitingRows } from './waiting-rows';

interface StockListProps {
  // A list with a new name replays the rows' animation.
  name?: string;
  stocks?: Stock[];
  header?: ReactElement;
  empty?: ReactElement;
  renderRow: (stock: Stock) => ReactElement;
}

export function StockList({ name, stocks, header, empty, renderRow }: StockListProps) {
  const { isError, refetch } = useStocks();
  const { listEnd } = useTabBarSpace();
  const waiting = isError ? (
    <LoadError title="Couldn't load stocks" onRetry={refetch} picture={<WaitingRows />} />
  ) : (
    <ListSkeleton />
  );
  return (
    // Rows that arrive with a page slide in with it. The empty pictures still play.
    <LayoutAnimationConfig skipEntering={Boolean(stocks?.length)}>
      <FlatList
        data={stocks}
        keyExtractor={({ symbol }) => `${name}-${symbol}`}
        renderItem={({ item }) => renderRow(item)}
        ListHeaderComponent={header}
        ListEmptyComponent={stocks ? empty : waiting}
        ListFooterComponent={Footer}
        ListFooterComponentStyle={styles.footer}
        initialNumToRender={FIRST_ROWS}
        automaticallyAdjustKeyboardInsets
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.list, { paddingBottom: listEnd }]}
      />
    </LayoutAnimationConfig>
  );
}

const styles = StyleSheet.create({
  list: { flexGrow: 1, paddingHorizontal: SCREEN_MARGIN },
  footer: { marginTop: 'auto' },
});
