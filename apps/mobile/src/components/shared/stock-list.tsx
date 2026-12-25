import type { Stock } from '@mini-trading/shared';
import { COLORS, useStocks } from '@mini-trading/shared/client';
import type { ReactElement } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { LayoutAnimationConfig } from 'react-native-reanimated';
import { LoadError } from '@/components/ui/load-error';
import { Shimmer } from '@/components/ui/skeleton';
import { RowSpaceProvider, useListSpace } from '@/hooks/use-row-space';
import { useTabBarSpace } from '@/hooks/use-tab-bar-space';
import { LOGO_SIZE, RADII, SCREEN_MARGIN, space, SPARKLINE } from '@/theme';
import { rowStyles } from './row-layout';
import { WaitingRows } from './waiting-rows';

// Enough rows to fill a tall phone.
const FIRST_ROWS = 14;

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
  const rowSpace = useListSpace(stocks);
  const waiting = isError ? (
    <LoadError title="Couldn't load stocks" onRetry={refetch} picture={<WaitingRows />} />
  ) : (
    <ListSkeleton />
  );
  return (
    // Rows that arrive with a page slide in with it. The empty pictures still play.
    <LayoutAnimationConfig skipEntering={Boolean(stocks?.length)}>
      <RowSpaceProvider value={rowSpace}>
        <FlatList
          data={stocks}
          keyExtractor={({ symbol }) => `${name}-${symbol}`}
          renderItem={({ item }) => renderRow(item)}
          ListHeaderComponent={header}
          ListEmptyComponent={stocks ? empty : waiting}
          initialNumToRender={FIRST_ROWS}
          automaticallyAdjustKeyboardInsets
          keyboardDismissMode="on-drag"
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[styles.list, { paddingBottom: listEnd }]}
        />
      </RowSpaceProvider>
    </LayoutAnimationConfig>
  );
}

function ListSkeleton() {
  return (
    <View accessible accessibilityLabel="Loading stocks" style={styles.loading}>
      <Rows />
      <Shimmer />
    </View>
  );
}

function Rows() {
  return Array.from({ length: FIRST_ROWS }, (_, index) => (
    <View key={index} style={rowStyles.row}>
      <View style={styles.logo} />
      <View style={rowStyles.name}>
        <View style={[styles.block, styles.name]} />
        <View style={[styles.block, styles.small]} />
      </View>
      <View style={[styles.block, styles.line]} />
      <View style={rowStyles.price}>
        <View style={[styles.block, styles.price]} />
        <View style={[styles.block, styles.small]} />
      </View>
    </View>
  ));
}

const styles = StyleSheet.create({
  list: { flexGrow: 1, paddingHorizontal: SCREEN_MARGIN },
  loading: { overflow: 'hidden' },
  block: { borderRadius: RADII.skeleton, backgroundColor: COLORS.line },
  logo: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    borderRadius: RADII.round,
    backgroundColor: COLORS.line,
  },
  name: { width: space(24), height: space(3.5) },
  price: { width: space(16), height: space(3.5) },
  small: { width: space(12), height: space(3) },
  line: { width: SPARKLINE.width, height: SPARKLINE.height * SPARKLINE.lineShare },
});
