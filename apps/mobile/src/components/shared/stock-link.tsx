import type { ReactNode } from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { useAppNavigation } from '@/hooks/use-app-navigation';
import { ENTER } from '@/theme';

interface StockLinkProps {
  symbol: string;
  label: string;
  style: StyleProp<ViewStyle>;
  children: ReactNode;
}

export function StockLink({ symbol, label, style, children }: StockLinkProps) {
  const navigation = useAppNavigation();
  return (
    <Animated.View entering={ENTER}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={() => navigation.navigate('Stock', { symbol })}
        style={({ pressed }) => [style, pressed && styles.pressed]}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({ pressed: { opacity: 0.5 } });
