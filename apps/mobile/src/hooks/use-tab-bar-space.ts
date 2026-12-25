import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { space, TAB_BAR_HEIGHT } from '@/theme';

// The bar floats, so lists need room at their end for the last row to clear it.
export function useTabBarSpace() {
  const bottom = Math.max(useSafeAreaInsets().bottom, space(4));
  return { bottom, listEnd: bottom + TAB_BAR_HEIGHT };
}
