import { useWatched } from '@mini-trading/shared/client';
import type { Stock } from '@mini-trading/shared';
import { StarIcon } from '@/components/shared/star-icon';

// Stars are always visible on touch screens. With a mouse, unstarred ones appear on hover.
export function StarToggle({ stock }: { stock: Stock }) {
  const { isWatched, toggle } = useWatched(stock.symbol);
  return (
    <button
      onClick={toggle}
      aria-pressed={isWatched}
      aria-label={`${stock.name} in watchlist`}
      className="group/star relative z-10 grid size-11 place-items-center rounded-full text-muted group-hover:opacity-100 hover:bg-star-tint focus-visible:opacity-100 aria-pressed:opacity-100 pointer-fine:opacity-0"
    >
      <StarIcon isWatched={isWatched} className="size-[18px]" />
    </button>
  );
}
