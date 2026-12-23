'use client';

import { useDispatch } from 'react-redux';
import { watchToggled } from '../store/watchlist-slice';
import { useAppSelector } from './use-app-selector';

export const useWatchlist = () => useAppSelector((state) => state.watchlist);

export function useWatched(symbol: string) {
  const dispatch = useDispatch();
  const isWatched = useAppSelector((state) => state.watchlist.includes(symbol));
  return { isWatched, toggle: () => dispatch(watchToggled(symbol)) };
}
