'use client';

import { formatPrice, usePriceFlash } from '@mini-trading/shared/client';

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
