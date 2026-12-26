'use client';

import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { stockOpened, type OpenedFrom } from '../store/analytics';

export function useStockOpened() {
  const dispatch = useDispatch();
  return useCallback(
    (symbol: string, from: OpenedFrom) => dispatch(stockOpened({ symbol, from })),
    [dispatch],
  );
}
