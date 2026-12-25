import { MORPH } from '@mini-trading/shared/client';
import { useEffect, useRef, useState } from 'react';
import { runFrames } from '@/lib/run-frames';

// 0 is the line and 1 is candles. Pressing the button halfway turns back from there.
export function useMorph(isCandles: boolean) {
  const target = isCandles ? 1 : 0;
  const [morph, setMorph] = useState(target);
  const shown = useRef(target);

  useEffect(() => {
    const from = shown.current;
    if (from === target) return;
    return runFrames(MORPH.duration, (share) => {
      shown.current = from + (target - from) * MORPH.easing(share);
      setMorph(shown.current);
    });
  }, [target]);

  return morph;
}
