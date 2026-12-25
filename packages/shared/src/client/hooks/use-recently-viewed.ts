'use client';

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { stockViewed, viewsReplaced } from '../store/recently-viewed-slice';
import { useAppSelector } from './use-app-selector';
import { useStocks } from './use-stocks';

export function useRecentlyViewed() {
  const dispatch = useDispatch();
  const { stocks = [] } = useStocks();
  const symbols = useAppSelector((state) => state.recentlyViewed);
  return {
    stocks: symbols.flatMap((symbol) => stocks.find((stock) => stock.symbol === symbol) ?? []),
    clear: () => dispatch(viewsReplaced([])),
  };
}

export function useSaveView(symbol: string) {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(stockViewed(symbol));
  }, [dispatch, symbol]);
}
