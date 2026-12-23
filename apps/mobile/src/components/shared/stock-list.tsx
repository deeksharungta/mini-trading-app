import { useStocks } from '@mini-trading/shared/client';
import { FlatList, StyleSheet, View } from 'react-native';
import { space } from '@/theme';
import { Footer } from './footer';
import { ListCell } from './list-cell';
import { FIRST_ROWS, ListSkeleton } from './list-skeleton';
import { LoadError } from './load-error';
import { StockRow } from './stock-row';

export function StockList() {
  const { stocks, isError, refetch } = useStocks();

  if (!stocks) {
    if (isError) return <LoadError title="Couldn't load stocks" onRetry={refetch} />;
    return (
      <View style={styles.list}>
        <ListSkeleton />
      </View>
    );
  }
  return (
    <FlatList
      data={stocks}
      keyExtractor={(stock) => stock.symbol}
      renderItem={({ item, index }) => (
        <ListCell isFirst={index === 0} isLast={index === stocks.length - 1}>
          <StockRow stock={item} />
        </ListCell>
      )}
      ListFooterComponent={Footer}
      initialNumToRender={FIRST_ROWS}
      contentContainerStyle={styles.list}
    />
  );
}

const styles = StyleSheet.create({ list: { paddingHorizontal: space(3) } });
