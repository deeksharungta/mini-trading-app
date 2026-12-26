import { useStocks } from '@mini-trading/shared/client';
import type { StaticScreenProps } from '@react-navigation/native';
import { useRef } from 'react';
import { StyleSheet, View, type HostInstance, type ScrollViewInstance } from 'react-native';
import Animated, {
  useAnimatedScrollHandler,
  useReducedMotion,
  useSharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { space } from '@/theme';
import { StockFacts } from './stock-facts';
import { StockHeader } from './stock-header';
import { StockPanel } from './stock-panel';

export function StockScreen({ route }: StaticScreenProps<{ symbol: string }>) {
  const { top, bottom } = useSafeAreaInsets();
  const { stocks } = useStocks();
  const isMotionReduced = useReducedMotion();
  const pageRef = useRef<ScrollViewInstance>(null);
  const priceEnd = useSharedValue(Infinity);
  const isPricePassed = useSharedValue(false);
  const onScroll = useAnimatedScrollHandler(({ contentOffset }) => {
    isPricePassed.set(contentOffset.y > priceEnd.get());
  });
  const scrollToShow = (view: HostInstance, height: number) => {
    const page = pageRef.current;
    if (!page) return;
    const screen = page.getBoundingClientRect();
    const { top } = view.getBoundingClientRect();
    const hidden = top + height + space(4) - (screen.bottom - bottom);
    // A text taller than the screen is shown from its start.
    const distance = Math.min(hidden, top - screen.top - space(12));
    if (distance > 0) page.scrollTo({ y: page.scrollTop + distance, animated: !isMotionReduced });
  };
  const stock = stocks?.find(({ symbol }) => symbol === route.params.symbol);
  // Only a loaded list links here, so there is always a stock.
  if (!stock) return null;

  return (
    // The key gives each stock a fresh page, so nothing is left over from the last one.
    <View key={stock.symbol} style={[styles.screen, { paddingTop: top }]}>
      <StockHeader stock={stock} isPricePassed={isPricePassed} />
      <Animated.ScrollView
        ref={pageRef}
        onScroll={onScroll}
        contentContainerStyle={[styles.content, { paddingBottom: bottom + space(5) }]}
      >
        <StockPanel stock={stock} priceEnd={priceEnd} />
        <StockFacts stock={stock} onOpenText={scrollToShow} />
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flexGrow: 1, gap: space(5), paddingTop: space(1) },
});
