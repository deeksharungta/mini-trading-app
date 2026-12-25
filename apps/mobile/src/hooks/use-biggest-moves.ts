import type { Stock } from '@mini-trading/shared';
import { useSortByMove, useStocks } from '@mini-trading/shared/client';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';

const COUNT = 5;

// Sorted again each time the screen opens.
export function useBiggestMoves() {
  const { stocks } = useStocks();
  const sortByMove = useSortByMove();
  const [moves, setMoves] = useState<Stock[]>();
  useFocusEffect(
    useCallback(() => {
      if (stocks) setMoves(sortByMove(stocks).slice(0, COUNT));
    }, [stocks, sortByMove]),
  );
  return moves;
}
