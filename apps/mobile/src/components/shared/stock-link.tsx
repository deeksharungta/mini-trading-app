import { useStockOpened, type OpenedFrom } from '@mini-trading/shared/client';
import type { ReactNode } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { Tappable } from '@/components/ui/tappable';
import { useAppNavigation } from '@/hooks/use-app-navigation';
import { ENTER } from '@/theme';

interface StockLinkProps {
  symbol: string;
  label: string;
  from: OpenedFrom;
  onOpen?: (symbol: string) => void;
  style: StyleProp<ViewStyle>;
  children: ReactNode;
}

export function StockLink({ symbol, label, from, onOpen, style, children }: StockLinkProps) {
  const navigation = useAppNavigation();
  const stockOpened = useStockOpened();
  function open() {
    onOpen?.(symbol);
    stockOpened(symbol, from);
    navigation.navigate('Stock', { symbol });
  }
  return (
    <Animated.View entering={ENTER}>
      <Tappable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={open}
        style={({ pressed }) => [style, pressed && styles.pressed]}
      >
        {children}
      </Tappable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({ pressed: { opacity: 0.5 } });
