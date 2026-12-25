import type { Stock } from '@mini-trading/shared';
import { changeBetween, COLORS, useQuote } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, withTiming, type SharedValue } from 'react-native-reanimated';
import { Icon } from '@/components/shared/icon';
import { LivePrice } from '@/components/shared/live-price';
import { PercentChange } from '@/components/shared/percent-change';
import { StockLogo } from '@/components/shared/stock-logo';
import { useAppNavigation } from '@/hooks/use-app-navigation';
import { space } from '@/theme';
import { IconButton } from './icon-button';
import { StarButton } from './star-button';

interface StockHeaderProps {
  stock: Stock;
  isPricePassed: SharedValue<boolean>;
}

export function StockHeader({ stock, isPricePassed }: StockHeaderProps) {
  const navigation = useAppNavigation();
  const quote = useQuote(stock);
  const fade = useAnimatedStyle(() => ({
    opacity: withTiming(isPricePassed.get() ? 1 : 0, { duration: 200 }),
  }));
  return (
    <View style={styles.header}>
      <IconButton accessibilityLabel="Back" onPress={() => navigation.goBack()}>
        <Icon name="back" color={COLORS.brand} />
      </IconButton>
      {/* Hidden because the page's own price already says it. */}
      <Animated.View aria-hidden style={[styles.price, fade]}>
        <StockLogo symbol={stock.symbol} size={space(6.5)} />
        <LivePrice price={quote.price} size="link" />
        <PercentChange change={changeBetween(quote.previousClose, quote.price)} />
      </Animated.View>
      <StarButton symbol={stock.symbol} />
    </View>
  );
}

const styles = StyleSheet.create({
  // The buttons are wider than their icons, so less space here lines the icons up with the page.
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: space(2.5) },
  // Large text can make this too wide. The change then wraps to a second line, which is hidden.
  price: {
    flex: 1,
    height: space(6.5),
    overflow: 'hidden',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    columnGap: space(2),
    rowGap: space(6.5),
  },
});
