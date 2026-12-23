import { useStocks } from '@mini-trading/shared/client';
import type { StaticScreenProps } from '@react-navigation/native';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Footer } from '@/components/shared/footer';
import { SCREEN_MARGIN, space } from '@/theme';
import { BackButton } from './back-button';
import { DayStats } from './day-stats';
import { StockHeader } from './stock-header';
import { StockPanel } from './stock-panel';

export function StockScreen({ route }: StaticScreenProps<{ symbol: string }>) {
  const { top, bottom } = useSafeAreaInsets();
  const { stocks } = useStocks();
  const stock = stocks?.find(({ symbol }) => symbol === route.params.symbol);
  // Only a loaded list links here, so there is always a stock.
  if (!stock) return null;

  return (
    // The key gives each stock a fresh page, so nothing is left over from the last one.
    <View key={stock.symbol} style={[styles.screen, { paddingTop: top }]}>
      <BackButton />
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: bottom }]}>
        <StockHeader stock={stock} />
        <StockPanel stock={stock} />
        <DayStats stock={stock} />
        <View style={styles.footer}>
          <Footer />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flexGrow: 1, gap: space(3), paddingHorizontal: SCREEN_MARGIN },
  footer: { marginTop: 'auto' },
});
