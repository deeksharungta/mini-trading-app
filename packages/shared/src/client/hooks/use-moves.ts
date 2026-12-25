'use client';

import { useCallback } from 'react';
import { shallowEqual, useStore } from 'react-redux';
import type { Period } from '../../history';
import type { Stock } from '../../stocks';
import type { Direction } from '../lib/format';
import { biggestMoves, changeOver, risingSummary } from '../lib/performance';
import { useAppSelector, type AppState } from '../store/store';
import { useHistories } from './use-history';
import { useStocks } from './use-stocks';

const quoteOf = (stock: Stock, { prices }: AppState) => prices.quotes[stock.symbol] ?? stock;

export const useMovingStocks = (stocks: Stock[] | undefined, direction?: Direction) =>
  useAppSelector((state) => {
    if (!direction) return stocks;
    return stocks?.filter(
      (stock) => changeOver('1D', quoteOf(stock, state))?.direction === direction,
    );
  }, shallowEqual);

// Sorts only when asked, so rows don't swap places while someone taps them.
export function useFindMoves(count: number) {
  const { stocks } = useStocks();
  const store = useStore<AppState>();
  return useCallback(
    () =>
      stocks && biggestMoves(stocks, (stock) => quoteOf(stock, store.getState())).slice(0, count),
    [stocks, store, count],
  );
}

export function useRisingSummary(stocks: Stock[], period: Period) {
  const { data: histories } = useHistories(period);
  return useAppSelector((state) => {
    const changes = stocks.map((stock) =>
      changeOver(period, quoteOf(stock, state), histories?.[stock.symbol]),
    );
    return risingSummary(changes, period);
  });
}
