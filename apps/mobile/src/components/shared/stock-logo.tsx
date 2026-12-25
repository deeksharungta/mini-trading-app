import { COLORS, logoUrl } from '@mini-trading/shared/client';
import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/text';
import { RADII } from '@/theme';

export function StockLogo({ symbol, size }: { symbol: string; size: number }) {
  const [hasFailed, setHasFailed] = useState(false);
  return (
    <View style={[styles.logo, { width: size, height: size }]}>
      {hasFailed ? (
        <Text font="semibold" color={COLORS.brand}>
          {symbol[0]}
        </Text>
      ) : (
        <Image
          // Logos rarely change, so the phone keeps the ones it has.
          source={{ uri: logoUrl(symbol), cache: 'force-cache' }}
          onError={() => setHasFailed(true)}
          style={{ width: size, height: size }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  logo: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: RADII.round,
    backgroundColor: COLORS.tint,
  },
});
