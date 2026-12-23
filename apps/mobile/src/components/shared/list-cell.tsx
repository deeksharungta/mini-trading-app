import { COLORS } from '@mini-trading/shared/client';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { RADII } from '@/theme';

interface ListCellProps {
  isFirst: boolean;
  isLast: boolean;
  children: ReactNode;
}

// The cells make up one card, so only its corners are rounded.
export function ListCell({ isFirst, isLast, children }: ListCellProps) {
  return (
    <View style={[styles.cell, isFirst && styles.first, isLast && styles.last]}>{children}</View>
  );
}

const styles = StyleSheet.create({
  cell: {
    borderWidth: 1,
    borderTopWidth: 0,
    borderColor: COLORS.line,
    backgroundColor: COLORS.card,
  },
  first: {
    borderTopWidth: 1,
    borderTopLeftRadius: RADII.card,
    borderTopRightRadius: RADII.card,
  },
  last: { borderBottomLeftRadius: RADII.card, borderBottomRightRadius: RADII.card },
});
