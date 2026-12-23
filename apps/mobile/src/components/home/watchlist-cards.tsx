import { useStocks, useWatchedStocks, useWatchlist } from '@mini-trading/shared/client';
import { FlatList, StyleSheet, View } from 'react-native';
import { Skeleton } from '@/components/shared/skeleton';
import { useAppNavigation } from '@/hooks/use-app-navigation';
import { CARD_WIDTH, RADII, SCREEN_MARGIN, space } from '@/theme';
import { SectionTitle } from './section-title';
import { WatchlistCard } from './watchlist-card';

export function WatchlistCards() {
  const navigation = useAppNavigation();
  const symbols = useWatchlist();
  const { isError } = useStocks();
  const stocks = useWatchedStocks();
  const isLoading = !stocks && !isError && symbols.length > 0;
  if (!isLoading && !stocks?.length) return null;
  return (
    <View style={styles.section}>
      <SectionTitle title="Your watchlist" onSeeAll={() => navigation.navigate('Watchlist')} />
      <FlatList
        horizontal
        data={stocks}
        keyExtractor={(stock) => stock.symbol}
        renderItem={({ item }) => <WatchlistCard stock={item} />}
        ListEmptyComponent={<Skeleton width={CARD_WIDTH} height={space(32)} radius={RADII.card} />}
        showsHorizontalScrollIndicator={false}
        // iOS scrolls Home to the top on a status bar tap only if one list allows it.
        scrollsToTop={false}
        style={styles.cards}
        contentContainerStyle={styles.content}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: { paddingBottom: space(3) },
  // The cards scroll to the edges of the screen, past the list's side margins.
  cards: { marginHorizontal: -SCREEN_MARGIN },
  content: { gap: space(2.5), paddingHorizontal: SCREEN_MARGIN },
});
