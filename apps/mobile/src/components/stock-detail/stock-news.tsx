import type { NewsItem } from '@mini-trading/shared';
import { COLORS, newsAge } from '@mini-trading/shared/client';
import { Image, Linking, StyleSheet, View } from 'react-native';
import { Tappable } from '@/components/ui/tappable';
import { Text } from '@/components/ui/text';
import { RADII, space } from '@/theme';

export function StockNews({ news }: { news: NewsItem[] }) {
  return news.map(({ id, headline, source, url, image, time }) => (
    <Tappable
      key={id}
      accessibilityRole="link"
      onPress={() => void Linking.openURL(url)}
      style={styles.item}
    >
      <View style={styles.words}>
        <Text size="link" font="medium" numberOfLines={2} style={styles.headline}>
          {headline}
        </Text>
        <Text size="label" color={COLORS.muted}>
          {source} · {newsAge(time)}
        </Text>
      </View>
      {image && <Image source={{ uri: image }} style={styles.image} />}
    </Tappable>
  ));
}

const styles = StyleSheet.create({
  item: { flexDirection: 'row', alignItems: 'center', gap: space(4), paddingVertical: space(3) },
  words: { flex: 1, gap: space(1) },
  headline: { lineHeight: space(5.5) },
  image: {
    width: space(14),
    height: space(14),
    borderRadius: RADII.button,
    backgroundColor: COLORS.line,
  },
});
