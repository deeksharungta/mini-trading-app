import { COLORS } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import { useAnnounce } from '@/hooks/use-announce';
import { space } from '@/theme';
import { Button } from './button';
import { Text } from './text';

export function LoadError({ title, onRetry }: { title: string; onRetry: () => void }) {
  useAnnounce(title);
  return (
    <View style={styles.message}>
      <Text size="link" font="semibold">
        {title}
      </Text>
      <Text color={COLORS.muted}>Check your connection, then try again.</Text>
      <Button label="Try again" onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  message: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space(1.5),
    padding: space(8),
  },
});
