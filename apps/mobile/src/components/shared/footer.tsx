import { COLORS } from '@mini-trading/shared/client';
import { Linking, Pressable, StyleSheet, View } from 'react-native';
import { space } from '@/theme';
import { Text } from './text';

export function Footer() {
  return (
    <View style={styles.footer}>
      <Pressable
        accessibilityRole="link"
        hitSlop={space(4)}
        onPress={() => Linking.openURL('https://elbstream.com/logos')}
      >
        {/* Elbstream asks for a visible link of at least 12 points, which is size 12 on a phone. */}
        <Text size="label" color={COLORS.muted} style={styles.link}>
          Logos by Elbstream
        </Text>
      </Pressable>
      <Text size="label" color={COLORS.muted}>
        Take-home demo, not a Sarwa product
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: { alignItems: 'center', gap: space(1), paddingVertical: space(5) },
  link: { textDecorationLine: 'underline' },
});
