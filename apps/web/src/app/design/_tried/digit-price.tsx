import { formatPrice } from '@mini-trading/shared/client';
import { useState } from 'react';
import styles from './tried.module.css';

// The first version of the price: only the digits that changed move and take a colour.
export function DigitPrice({ price, className }: { price: number; className: string }) {
  const [shown, setShown] = useState({ price, previous: price });
  if (shown.price !== price) setShown({ price, previous: shown.price });

  const before = formatPrice(shown.previous);
  const move = price > shown.previous ? styles.digitUp : styles.digitDown;
  return (
    <p className={className}>
      {[...formatPrice(price)].map((digit, index) => (
        <span
          key={`${index}${digit}`}
          className={`inline-block ${digit === before[index] ? '' : move}`}
        >
          {digit}
        </span>
      ))}
    </p>
  );
}
