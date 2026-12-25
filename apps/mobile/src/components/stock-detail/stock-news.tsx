import type { NewsItem } from '@mini-trading/shared';
import { COLORS, newsAge } from '@mini-trading/shared/client';
import { useState } from 'react';
import { FlatList, Image, Linking, StyleSheet, View } from 'react-native';
import { StockLogo } from '@/components/shared/stock-logo';
import { PressScale } from '@/components/ui/press-scale';
import { Text } from '@/components/ui/text';
import { LARGE_LOGO_SIZE, RADII, SCREEN_MARGIN, space } from '@/theme';

const CARD_WIDTH = space(64);
const GAP = space(4);

export function StockNews({ symbol, news }: { symbol: string; news: NewsItem[] }) {
  return (
    <FlatList
      horizontal
      accessibilityLabel="News"
      data={news}
      keyExtractor={({ id }) => String(id)}
      renderItem={({ item }) => <NewsCard symbol={symbol} item={item} />}
      showsHorizontalScrollIndicator={false}
      // Each swipe stops with a card lined up with the page.
      snapToInterval={CARD_WIDTH + GAP}
      decelerationRate="fast"
      // iOS scrolls a screen to the top on a status bar tap only if one list allows it.
      scrollsToTop={false}
      style={styles.list}
      contentContainerStyle={styles.content}
    />
  );
}

function NewsCard({ symbol, item }: { symbol: string; item: NewsItem }) {
  const { headline, source, url, image, time } = item;
  const [hasFailed, setHasFailed] = useState(false);
  return (
    <PressScale
      accessibilityRole="link"
      onPress={() => void Linking.openURL(url)}
      style={styles.card}
    >
      <View style={styles.picture}>
        {/* The logo shows until the picture has loaded. */}
        <StockLogo symbol={symbol} size={LARGE_LOGO_SIZE} />
        {image && !hasFailed && (
          <Image
            source={{ uri: image }}
            onError={() => setHasFailed(true)}
            style={StyleSheet.absoluteFill}
          />
        )}
      </View>
      <Text size="link" font="medium" numberOfLines={3} style={styles.headline}>
        {headline}
      </Text>
      <Text size="label" color={COLORS.muted} numberOfLines={1}>
        {source} · {newsAge(time)}
      </Text>
    </PressScale>
  );
}

const styles = StyleSheet.create({
  // The cards scroll to the edges of the screen, past the page's side margins.
  list: { marginHorizontal: -SCREEN_MARGIN },
  content: { gap: GAP, paddingHorizontal: SCREEN_MARGIN },
  card: { width: CARD_WIDTH, gap: space(1) },
  picture: {
    width: CARD_WIDTH,
    aspectRatio: 16 / 9,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: space(2),
    borderRadius: RADII.card,
    backgroundColor: COLORS.tint,
  },
  headline: { lineHeight: space(5.5) },
});
