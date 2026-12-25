import { COLORS, useRecentSearches } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { SectionTitle } from '@/components/shared/section-title';
import { StockStrip } from '@/components/shared/stock-strip';
import { Tappable } from '@/components/shared/tappable';
import { Text } from '@/components/shared/text';
import { space } from '@/theme';

const TITLE = 'Recent searches';

export function RecentSearches() {
  const { stocks, clear } = useRecentSearches();
  if (!stocks.length) return null;
  return (
    <View style={styles.recent}>
      <SectionTitle title={TITLE}>
        <Tappable
          accessibilityRole="button"
          accessibilityLabel="Clear recent searches"
          onPress={clear}
          style={styles.clear}
        >
          <Text font="medium" color={COLORS.muted}>
            Clear
          </Text>
        </Tappable>
      </SectionTitle>
      <StockStrip title={TITLE} stocks={stocks} text="symbol" />
    </View>
  );
}

const styles = StyleSheet.create({
  recent: { paddingBottom: space(4) },
  clear: { minHeight: space(11), justifyContent: 'center', paddingLeft: space(5) },
});
