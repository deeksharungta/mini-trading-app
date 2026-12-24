'use client';

import { useState } from 'react';
import { Button } from '@/components/shared/button';
import { LivePrice } from '@/components/shared/live-price';
import { DigitPrice } from './_tried/digit-price';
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
