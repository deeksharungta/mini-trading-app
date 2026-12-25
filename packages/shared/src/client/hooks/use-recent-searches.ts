'use client';

import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { stockSearched, searchesReplaced } from '../store/recent-searches-slice';
import { useAppSelector } from './use-app-selector';
import { useStocks } from './use-stocks';

export function useRecentSearches() {
  const dispatch = useDispatch();
  const { stocks = [] } = useStocks();
  const symbols = useAppSelector((state) => state.recentSearches);
  return {
    stocks: symbols.flatMap((symbol) => stocks.find((stock) => stock.symbol === symbol) ?? []),
    clear: () => dispatch(searchesReplaced([])),
  };
}

export function useSaveSearch() {
  const dispatch = useDispatch();
  return useCallback((symbol: string) => dispatch(stockSearched(symbol)), [dispatch]);
}
