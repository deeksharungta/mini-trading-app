import { MORPH } from '@mini-trading/shared/client';
import { useEffect } from 'react';
import { useSharedValue, withTiming } from 'react-native-reanimated';

// 0 is the line and 1 is candles.
export function useMorph(isCandles: boolean) {
  const target = isCandles ? 1 : 0;
  const morph = useSharedValue(target);
  useEffect(() => {
    morph.set(withTiming(target, MORPH));
  }, [morph, target]);
  return morph;
}
