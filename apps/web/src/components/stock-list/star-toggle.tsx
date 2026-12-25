import type { Stock } from '@mini-trading/shared';
import { StarIcon } from '@/components/shared/star-icon';
import { useStarPress } from '@/hooks/use-star-press';

// Touch screens can't hover, so the star is always visible there.
export function StarToggle({ stock }: { stock: Stock }) {
  const { isWatched, handleClick } = useStarPress(stock.symbol);

  return (
    <button
      onClick={handleClick}
      aria-pressed={isWatched}
      aria-label={`${stock.name} in watchlist`}
      className="relative z-10 grid size-11 place-items-center @max-tight:col-start-3 @max-tight:row-start-1 rounded-full text-muted group-hover:opacity-100 hover:bg-star-tint focus-visible:opacity-100 aria-pressed:opacity-100 pointer-fine:opacity-0"
    >
      <StarIcon isWatched={isWatched} className="size-4.5" />
    </button>
  );
}
