'use client';

import { useDispatch } from 'react-redux';
import { useAppSelector } from '../store/store';
import { watchToggled } from '../store/watchlist-slice';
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
