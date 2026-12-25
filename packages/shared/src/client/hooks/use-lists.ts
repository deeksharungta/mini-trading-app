'use client';

import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { searchesReplaced, stockSearched, watchToggled } from '../store/list-slices';
import { useAppSelector } from '../store/store';
import { useStocks } from './use-stocks';

export const useWatchlist = () => useAppSelector((state) => state.watchlist);

export function useWatchedStocks() {
  const { stocks } = useStocks();
  const watchlist = useWatchlist();
  return stocks?.filter((stock) => watchlist.includes(stock.symbol));
}

export function useWatched(symbol: string) {
  const dispatch = useDispatch();
  const isWatched = useAppSelector((state) => state.watchlist.includes(symbol));
  return { isWatched, toggle: () => dispatch(watchToggled(symbol)) };
}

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
