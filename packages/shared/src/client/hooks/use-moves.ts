'use client';

import { useCallback } from 'react';
import { shallowEqual, useStore } from 'react-redux';
import type { Period } from '../../history';
import type { Stock } from '../../stocks';
import type { Direction } from '../lib/format';
import { biggestMoves, changeOver, risingSummary } from '../lib/performance';
import type { AppState } from '../store/store';
import { useAppSelector } from './use-app-selector';
import { useHistories } from './use-history';

const quoteOf = (stock: Stock, { prices }: AppState) => prices.quotes[stock.symbol] ?? stock;

// Stocks that are up or down today. Without a direction, it's all of them.
export const useMovingStocks = (stocks: Stock[] | undefined, direction?: Direction) =>
  useAppSelector((state) => {
    if (!direction) return stocks;
    return stocks?.filter(
      (stock) => changeOver('1D', quoteOf(stock, state))?.direction === direction,
    );
  }, shallowEqual);

// Sorts only when asked, so rows don't swap places while someone taps them.
export function useSortByMove() {
  const store = useStore<AppState>();
  return useCallback(
    (stocks: Stock[]) => biggestMoves(stocks, (stock) => quoteOf(stock, store.getState())),
    [store],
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
