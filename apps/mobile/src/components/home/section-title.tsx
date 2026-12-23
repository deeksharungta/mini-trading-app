import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/shared/text';
import { space } from '@/theme';

export function SectionTitle({ title }: { title: string }) {
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" size="section" font="semibold">
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { minHeight: space(11), justifyContent: 'center', paddingLeft: space(0.5) },
});
