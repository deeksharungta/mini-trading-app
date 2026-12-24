import { useWatched } from '@mini-trading/shared/client';
import type { MouseEvent } from 'react';
import { flyToWatchlist } from '@/lib/fly-to-watchlist';

export function useStarPress(symbol: string) {
  const { isWatched, toggle } = useWatched(symbol);
  function handleClick({ currentTarget }: MouseEvent<HTMLButtonElement>) {
    toggle();
    if (!isWatched) flyToWatchlist(currentTarget);
  }
  return { isWatched, handleClick };
}
