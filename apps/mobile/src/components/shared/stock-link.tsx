import type { ReactNode } from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { useAppNavigation } from '@/hooks/use-app-navigation';
import { ENTER } from '@/theme';

interface StockLinkProps {
  symbol: string;
  label: string;
  onOpen?: (symbol: string) => void;
  style: StyleProp<ViewStyle>;
  children: ReactNode;
}

export function StockLink({ symbol, label, onOpen, style, children }: StockLinkProps) {
  const navigation = useAppNavigation();
  function open() {
    onOpen?.(symbol);
    navigation.navigate('Stock', { symbol });
  }
  return (
    <Animated.View entering={ENTER}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={open}
        style={({ pressed }) => [style, pressed && styles.pressed]}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({ pressed: { opacity: 0.5 } });
