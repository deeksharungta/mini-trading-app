'use client';

import {
  ARROWS,
  formatPercent,
  formatPrice,
  usePriceFlash,
  type Change,
} from '@mini-trading/shared/client';
import { DIRECTION_COLORS } from '@/lib/constants';

const FLASHES = { gain: 'animate-flash-gain', loss: 'animate-flash-loss' };

export function LivePrice({ price, className }: { price: number; className: string }) {
  const flash = usePriceFlash(price);
  const text = formatPrice(price);
  return (
    <p className={className}>
      {/* A new key for a new price restarts the flash. */}
      <span key={text} className={flash && FLASHES[flash]}>
        {text}
      </span>
    </p>
  );
}

export function PercentChange({ change }: { change: Change }) {
  const { direction, percent } = change;
  return (
    <span className={`inline-flex items-center gap-1 ${DIRECTION_COLORS[direction]}`}>
      {direction !== 'flat' && (
        <svg
          viewBox="0 0 8 7"
          role="img"
          aria-label={direction}
          className="h-1.75 w-2 fill-current"
        >
          <path d={ARROWS[direction]} />
        </svg>
      )}
      {formatPercent(percent)}
    </span>
  );
}
