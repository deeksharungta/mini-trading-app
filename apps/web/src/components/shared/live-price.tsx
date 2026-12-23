'use client';

import { formatPrice, usePriceDigits } from '@mini-trading/shared/client';

const ANIMATIONS = {
  gain: 'animate-price-up',
  loss: 'animate-price-down',
};

export function LivePrice({ price, className }: { price: number; className: string }) {
  const digits = usePriceDigits(price);
  return (
    <p className={className}>
      <span className="sr-only">{formatPrice(price)}</span>
      <span aria-hidden="true">
        {digits.map(({ digit, flash }, index) => (
          // A new key for a new digit restarts the animation.
          <span
            key={`${index}${digit}`}
            className={`inline-block ${flash ? ANIMATIONS[flash] : ''}`}
          >
            {digit}
          </span>
        ))}
      </span>
    </p>
  );
}
