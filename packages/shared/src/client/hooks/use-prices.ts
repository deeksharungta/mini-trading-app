'use client';

import { useState } from 'react';
import type { Quote, Stock } from '../../stocks';
import { markChangedDigits, priceFlash } from '../lib/format';
import { priceStatus } from '../lib/price-status';
import { useAppSelector } from './use-app-selector';
import { useStocks } from './use-stocks';

const keepLast = () => true;

// A paused quote keeps its last price, so a hidden list doesn't redraw every second.
export const useQuote = (stock: Stock, isPaused = false): Quote =>
  useAppSelector((state) => state.prices.quotes[stock.symbol], isPaused ? keepLast : undefined) ??
  stock;

export function usePriceSource() {
  const { source: listSource } = useStocks();
  return useAppSelector((state) => state.prices.source) ?? listSource;
}

export function usePriceStatus() {
  const source = usePriceSource();
  const { isError } = useStocks();
  const connection = useAppSelector((state) => state.prices.connection);
  return priceStatus(source, connection, isError);
}

export function usePriceDigits(price: number) {
  const [change, setChange] = useState({ price, previous: price });
  if (change.price !== price) setChange({ price, previous: change.price });
  return markChangedDigits(change.previous, price);
}

export function usePriceFlash(price: number) {
  const [last, setLast] = useState<{ price: number; flash?: 'gain' | 'loss' }>({ price });
  const flash = priceFlash(last.price, price);
  if (flash) setLast({ price, flash });
  return last.flash;
}
