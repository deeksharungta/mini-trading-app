'use client';

import { useState } from 'react';
import type { Quote, Stock } from '../../stocks';
import { markChangedDigits } from '../lib/format';
import { priceStatus } from '../lib/price-status';
import { useAppSelector } from './use-app-selector';
import { useStocks } from './use-stocks';

export const useQuote = (stock: Stock): Quote =>
  useAppSelector((state) => state.prices.quotes[stock.symbol]) ?? stock;

export function usePriceStatus() {
  const source = useAppSelector((state) => state.prices.source);
  const connection = useAppSelector((state) => state.prices.connection);
  const { source: listSource } = useStocks();
  return priceStatus(source ?? listSource, connection);
}

export function usePriceDigits(price: number) {
  const [change, setChange] = useState({ price, previous: price });
  if (change.price !== price) setChange({ price, previous: change.price });
  return markChangedDigits(change.previous, price);
}
