import type { Stock } from '@mini-trading/shared';
import { useStocks } from '@mini-trading/shared/client';
import type { ReactElement } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { useTabBarSpace } from '@/hooks/use-tab-bar-space';
import { SCREEN_MARGIN } from '@/theme';
import { Footer } from './footer';
import { ListCell } from './list-cell';
import { FIRST_ROWS, ListSkeleton } from './list-skeleton';
import { LoadError } from './load-error';
import { StockRow } from './stock-row';

interface StockListProps {
  stocks?: Stock[];
  header?: ReactElement;
  empty?: ReactElement;
}

export function StockList({ stocks, header, empty }: StockListProps) {
  const { isError, refetch } = useStocks();
  const { listEnd } = useTabBarSpace();
  const waiting = isError ? (
    <LoadError title="Couldn't load stocks" onRetry={refetch} />
  ) : (
    <ListSkeleton />
  );
  return (
    <FlatList
      data={stocks}
      keyExtractor={(stock) => stock.symbol}
      renderItem={({ item, index }) => (
        <ListCell isFirst={index === 0} isLast={index + 1 === stocks?.length}>
          <StockRow stock={item} />
        </ListCell>
      )}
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
  );
}

const styles = StyleSheet.create({
  list: { flexGrow: 1, paddingHorizontal: SCREEN_MARGIN },
  footer: { marginTop: 'auto' },
});
