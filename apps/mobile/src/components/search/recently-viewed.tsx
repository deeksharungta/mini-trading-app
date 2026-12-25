import { COLORS, useRecentlyViewed } from '@mini-trading/shared/client';
import { Pressable, StyleSheet, View } from 'react-native';
import { SectionTitle } from '@/components/shared/section-title';
import { StockStrip } from '@/components/shared/stock-strip';
import { Text } from '@/components/shared/text';
import { space } from '@/theme';

const TITLE = 'Recently viewed';

export function RecentlyViewed() {
  const { stocks, clear } = useRecentlyViewed();
  if (!stocks.length) return null;
  return (
    <View style={styles.recent}>
      <SectionTitle title={TITLE}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Clear recently viewed"
          onPress={clear}
          style={styles.clear}
        >
          <Text font="medium" color={COLORS.muted}>
            Clear
          </Text>
        </Pressable>
      </SectionTitle>
      <StockStrip title={TITLE} stocks={stocks} text="symbol" />
    </View>
  );
}

const styles = StyleSheet.create({
  recent: { paddingBottom: space(4) },
  clear: { minHeight: space(11), justifyContent: 'center', paddingLeft: space(5) },
});
