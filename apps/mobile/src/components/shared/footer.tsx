import { COLORS } from '@mini-trading/shared/client';
import { Linking, Pressable, StyleSheet, View } from 'react-native';
import { space } from '@/theme';
import { Text } from './text';

export function Footer() {
  return (
    <View style={styles.footer}>
      <Text size="small" color={COLORS.muted}>
        Take-home demo, not a Sarwa product
      </Text>
      <Pressable
        accessibilityRole="link"
        onPress={() => Linking.openURL('https://elbstream.com')}
        style={styles.link}
      >
        {/* Elbstream asks for a visible link of at least 16px wherever its logos are shown. */}
        <Text size="link" color={COLORS.muted}>
          Logos by Elbstream
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: { alignItems: 'center', paddingTop: space(5) },
  link: { minHeight: space(11), justifyContent: 'center' },
});
