import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { space } from '@/theme';
import { Text } from './text';

export function SectionTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <View style={styles.row}>
      <Text accessibilityRole="header" size="heading" font="semibold">
        {title}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: space(11),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
