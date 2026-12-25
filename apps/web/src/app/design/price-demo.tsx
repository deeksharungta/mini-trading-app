'use client';

import { formatPrice } from '@mini-trading/shared/client';
import { useState } from 'react';
import { LivePrice } from '@/components/shared/live-price';
import { Button } from '@/components/ui/button';
import styles from './_tried/tried.module.css';
import { Dropped, InTheApp } from './section';

const START = 342.23;
const STEP = 0.37;
const PRICE = 'pb-4 text-price leading-none font-semibold tracking-tight';
const CELL = 'flex flex-col items-center p-4 pt-10 pb-6 text-center';

export function PriceDemo() {
  const [price, setPrice] = useState(START);
  return (
    <div className="rounded-card border border-line bg-card">
      <div className="grid divide-line max-md:divide-y md:grid-cols-2 md:divide-x">
        <div className={CELL}>
          <LivePrice price={price} className={PRICE} />
          <h3 className="flex items-center gap-2 font-semibold">
            The whole price flashes <InTheApp />
          </h3>
          <p className="max-w-xs text-sm text-muted">
            No digit moves, so the price can be read at any moment.
          </p>
        </div>
        <div className={CELL}>
          <DigitPrice price={price} className={PRICE} />
          <h3 className="flex items-center gap-2 font-semibold">
            Only the changed digits move <Dropped />
          </h3>
          <p className="max-w-xs text-sm text-muted">
            On a busy phone a digit could go missing, and $440.99 was read as $440.9.
          </p>
        </div>
      </div>
      <div className="flex justify-center gap-3 border-t border-line pb-5">
        <Button onClick={() => setPrice(price + STEP)}>Price up</Button>
        <Button onClick={() => setPrice(price - STEP)}>Price down</Button>
      </div>
    </div>
  );
}

// The first version of the price: only the digits that changed move and take a colour.
function DigitPrice({ price, className }: { price: number; className: string }) {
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
