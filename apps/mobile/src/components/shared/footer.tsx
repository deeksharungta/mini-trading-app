import { COLORS } from '@mini-trading/shared/client';
import { Linking, StyleSheet, View } from 'react-native';
import { space } from '@/theme';
import { Tappable } from './tappable';
import { Text } from './text';

// Stops at the gap below, so a tap on the next line doesn't open the link.
const TAP_AREA = { top: space(5), bottom: space(2), left: space(4), right: space(4) };

export function Footer() {
  return (
    <View style={styles.footer}>
      <Tappable
        accessibilityRole="link"
        hitSlop={TAP_AREA}
        onPress={() => Linking.openURL('https://elbstream.com/logos')}
      >
        {/* Elbstream asks for a visible link of at least 12 points, which is size 16 on a phone. */}
        <Text size="link" color={COLORS.muted} style={styles.link}>
          Logos by Elbstream
        </Text>
      </Tappable>
      <Text size="label" color={COLORS.muted}>
        Take-home demo, not a Sarwa product
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: { alignItems: 'center', gap: space(2), paddingVertical: space(5) },
  link: { textDecorationLine: 'underline' },
});
