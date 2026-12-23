'use client';

import { useState } from 'react';
import type { Quote, Stock } from '../../stocks';
import { formatPrice } from '../lib/format';
import { useAppSelector } from './use-app-selector';
import { useStocks } from './use-stocks';

// The live price once one has arrived, and the price the list loaded with until then.
export const useQuote = (stock: Stock): Quote =>
  useAppSelector((state) => state.prices.quotes[stock.symbol]) ?? stock;

const SOURCE_LABELS = { live: 'Live from IEX', simulated: 'Simulated prices' };
export type PriceStatus = 'live' | 'simulated' | 'connecting' | 'reconnecting';

export function usePriceStatus(): { status: PriceStatus; label: string } {
  const prices = useAppSelector((state) => state.prices);
  const { source: listSource } = useStocks();
  const source = prices.source ?? listSource;
  if (!source) return { status: 'connecting', label: 'Connecting' };
  if (prices.connection === 'reconnecting') {
    const label = source === 'simulated' ? 'Simulated, reconnecting' : 'Reconnecting';
    return { status: 'reconnecting', label };
  }
  return { status: source, label: SOURCE_LABELS[source] };
}

// Splits the price into characters and marks the ones that just changed, so only those flash.
export function usePriceDigits(price: number) {
  const [change, setChange] = useState({ price, previous: price });
  if (change.price !== price) setChange({ price, previous: change.price });
  const before = formatPrice(change.previous);
  const flash = price > change.previous ? ('gain' as const) : ('loss' as const);
  return [...formatPrice(price)].map((digit, index) => ({
    digit,
    flash: digit === before[index] ? undefined : flash,
  }));
}
