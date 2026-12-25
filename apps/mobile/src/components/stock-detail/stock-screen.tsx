import { useSaveView, useStocks } from '@mini-trading/shared/client';
import type { StaticScreenProps } from '@react-navigation/native';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Footer } from '@/components/shared/footer';
import { space } from '@/theme';
import { StockFacts } from './stock-facts';
import { StockHeader } from './stock-header';
import { StockPanel } from './stock-panel';

export function StockScreen({ route }: StaticScreenProps<{ symbol: string }>) {
  const { top, bottom } = useSafeAreaInsets();
  const { stocks } = useStocks();
  useSaveView(route.params.symbol);
  const priceEnd = useSharedValue(Infinity);
  const isPricePassed = useSharedValue(false);
  const onScroll = useAnimatedScrollHandler(({ contentOffset }) => {
    isPricePassed.set(contentOffset.y > priceEnd.get());
  });
  const stock = stocks?.find(({ symbol }) => symbol === route.params.symbol);
  // Only a loaded list links here, so there is always a stock.
  if (!stock) return null;

  return (
    // The key gives each stock a fresh page, so nothing is left over from the last one.
    <View key={stock.symbol} style={[styles.screen, { paddingTop: top }]}>
      <StockHeader stock={stock} isPricePassed={isPricePassed} />
      <Animated.ScrollView
        onScroll={onScroll}
        contentContainerStyle={[styles.content, { paddingBottom: bottom }]}
      >
        <StockPanel stock={stock} priceEnd={priceEnd} />
        <StockFacts stock={stock} />
        <Footer />
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flexGrow: 1, gap: space(5), paddingTop: space(1) },
});
