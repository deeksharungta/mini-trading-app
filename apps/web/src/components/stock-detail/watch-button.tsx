import { StarIcon } from '@/components/shared/star-icon';
import { useStarPress } from '@/hooks/use-star-press';

const LABEL = 'col-start-1 row-start-1 transition duration-300';

// Smaller screens show only the star, which leaves room for the stock's name.
export function WatchButton({ symbol }: { symbol: string }) {
  const { isWatched, handleClick } = useStarPress(symbol);

  return (
    <button
      onClick={handleClick}
      className={`relative flex size-11 shrink-0 items-center justify-center gap-2 rounded-lg border bg-card text-sm font-semibold text-brand transition active:scale-97 lg:w-auto lg:pr-4 lg:pl-3 ${isWatched ? 'border-star hover:border-star-edge' : 'border-line hover:border-brand'}`}
    >
      <span className="absolute inset-0 overflow-hidden rounded-lg">
        <span
          className={`absolute top-1/2 left-6 -mt-48 -ml-48 size-96 rounded-full bg-star-tint transition-transform duration-300 ${isWatched ? '' : 'scale-0'}`}
        />
      </span>
      <StarIcon isWatched={isWatched} className="size-5.5" />
      <span className="relative grid overflow-hidden max-lg:sr-only">
        <span
          aria-hidden={isWatched}
          className={`${LABEL} ${isWatched ? '-translate-y-full opacity-0' : ''}`}
        >
          Add to watchlist
        </span>
        <span
          aria-hidden={!isWatched}
          className={`${LABEL} ${isWatched ? '' : 'translate-y-full opacity-0'}`}
        >
          In your watchlist
        </span>
      </span>
    </button>
  );
}
