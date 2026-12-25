import { useSortByMove, useStocks } from '@mini-trading/shared/client';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';

const COUNT = 5;

// Sorted again each time the screen opens.
export function useBiggestMoves() {
  const { stocks } = useStocks();
  const sortByMove = useSortByMove();
  const findMoves = useCallback(
    () => stocks && sortByMove(stocks).slice(0, COUNT),
    [stocks, sortByMove],
  );
  const [moves, setMoves] = useState(findMoves);
  useFocusEffect(useCallback(() => setMoves(findMoves()), [findMoves]));
  return moves;
}
