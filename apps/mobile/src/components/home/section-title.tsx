import { COLORS } from '@mini-trading/shared/client';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/shared/text';
import { space } from '@/theme';

export function SectionTitle({ title, onSeeAll }: { title: string; onSeeAll?: () => void }) {
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" size="section" font="semibold">
        {title}
      </Text>
      {onSeeAll && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`See all of ${title.toLowerCase()}`}
          onPress={onSeeAll}
          style={styles.seeAll}
        >
          <Text size="label" font="medium" color={COLORS.gain}>
            See all
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    minHeight: space(11),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: space(0.5),
  },
  seeAll: {
    minWidth: space(11),
    minHeight: space(11),
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingHorizontal: space(0.5),
  },
});
