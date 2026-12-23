'use client';

import { queryOptions, useQuery } from '@tanstack/react-query';
import { useState, useSyncExternalStore } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { Period } from '../history';
import type { Quote, Stock } from '../stocks';
import { fetchHistory, fetchStocks } from './dummy';
import { formatPrice } from './format';
import { periodChanged } from './period-slice';
import type { AppState } from './store';
import { watchToggled } from './watchlist-slice';

const ONE_MINUTE = 60_000;

const useAppSelector = useSelector.withTypes<AppState>();

// False only while the browser takes over the server's HTML, which was made without any data.
const useIsHydrated = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

export function useStocks() {
  const isHydrated = useIsHydrated();
  const { data, isError, refetch } = useQuery({
    queryKey: ['stocks'],
    queryFn: fetchStocks,
    staleTime: ONE_MINUTE,
  });
  const shown = isHydrated ? data : undefined;
  return { stocks: shown?.stocks, source: shown?.source, isError, refetch };
}

export const historyQuery = (symbol: string, period: Period) =>
  queryOptions({
    queryKey: ['history', symbol, period],
    queryFn: () => fetchHistory(symbol, period),
    staleTime: ONE_MINUTE,
    select: (response) => response.points,
  });

export const useDayHistory = (symbol: string) => useQuery(historyQuery(symbol, '1D'));

// The live price once one has arrived, and the price the list loaded with until then.
export const useQuote = (stock: Stock): Quote =>
  useAppSelector((state) => state.prices.quotes[stock.symbol]) ?? stock;

export const useWatchlist = () => useAppSelector((state) => state.watchlist);

export function useWatched(symbol: string) {
  const dispatch = useDispatch();
  const isWatched = useAppSelector((state) => state.watchlist.includes(symbol));
  return { isWatched, toggle: () => dispatch(watchToggled(symbol)) };
}

export function usePeriod() {
  const dispatch = useDispatch();
  const period = useAppSelector((state) => state.period);
  return { period, setPeriod: (next: Period) => dispatch(periodChanged(next)) };
}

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
