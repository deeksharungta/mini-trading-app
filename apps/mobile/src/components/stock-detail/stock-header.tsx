import type { Stock } from '@mini-trading/shared';
import { COLORS } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { Icon } from '@/components/shared/icon';
import { Text } from '@/components/shared/text';
import { useAppNavigation } from '@/hooks/use-app-navigation';
import { SCREEN_MARGIN, space } from '@/theme';
import { RoundButton } from './round-button';
import { StarButton } from './star-button';

export function StockHeader({ stock }: { stock: Stock }) {
  const navigation = useAppNavigation();
  return (
    <View style={styles.header}>
      <RoundButton accessibilityLabel="Back" onPress={() => navigation.goBack()}>
        <Icon name="back" color={COLORS.brand} />
      </RoundButton>
      <View style={styles.name}>
        <Text
          accessibilityRole="header"
          size="name"
          font="heading"
          color={COLORS.brand}
          numberOfLines={1}
        >
          {stock.name}
        </Text>
        <Text size="label" color={COLORS.muted}>
          {stock.symbol} · {stock.exchange}
        </Text>
      </View>
      <StarButton symbol={stock.symbol} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(3),
    paddingTop: space(1),
    paddingBottom: space(3),
    paddingHorizontal: SCREEN_MARGIN,
  },
  name: { flex: 1, alignItems: 'center' },
});
