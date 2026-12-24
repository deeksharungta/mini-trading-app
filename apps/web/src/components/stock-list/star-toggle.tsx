import { useWatched } from '@mini-trading/shared/client';
import type { Stock } from '@mini-trading/shared';
import type { MouseEvent } from 'react';
import { StarIcon } from '@/components/shared/star-icon';
import { flyToWatchlist } from '@/lib/fly-to-watchlist';

// Touch screens can't hover, so the star is always visible there.
export function StarToggle({ stock }: { stock: Stock }) {
  const { isWatched, toggle } = useWatched(stock.symbol);
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (!isWatched) flyToWatchlist(event.currentTarget);
    toggle();
  }

  return (
    <button
      onClick={handleClick}
      aria-pressed={isWatched}
      aria-label={`${stock.name} in watchlist`}
      className="group/star relative z-10 grid size-11 place-items-center rounded-full text-muted group-hover:opacity-100 hover:bg-star-tint focus-visible:opacity-100 aria-pressed:opacity-100 pointer-fine:opacity-0"
    >
      <StarIcon isWatched={isWatched} className="size-4.5" />
    </button>
  );
}
