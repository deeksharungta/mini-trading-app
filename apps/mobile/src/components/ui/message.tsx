import { COLORS } from '@mini-trading/shared/client';
import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { useAnnounce } from '@/hooks/use-announce';
import { ENTER, space } from '@/theme';
import { Button } from './button';
import { Text } from './text';

interface MessageProps {
  title: string;
  text?: string;
  button?: { label?: string; onPress: () => void };
  picture?: ReactNode;
}

// Every error and empty state. Without its own text, it is a failed request.
export function Message({
  title,
  text = 'Check your connection, then try again.',
  button,
  picture,
}: MessageProps) {
  useAnnounce(title);
  return (
    <Animated.View entering={ENTER} style={styles.message}>
      {picture}
      <Text size="link" font="semibold" style={styles.text}>
        {title}
      </Text>
      <Text color={COLORS.muted} style={styles.text}>
        {text}
      </Text>
      {button && <Button label="Try again" {...button} />}
    </Animated.View>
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
  text: { textAlign: 'center' },
});
