import { useWatched } from '@mini-trading/shared/client';
import { StarIcon } from '@/components/shared/star-icon';

const LABEL = 'col-start-1 row-start-1 transition duration-300 ease-out';

// Phones show only the star, which leaves room for the stock's name.
export function WatchButton({ symbol }: { symbol: string }) {
  const { isWatched, toggle } = useWatched(symbol);
  return (
    <button
      onClick={toggle}
      className={`group/star relative flex size-11 shrink-0 items-center justify-center gap-2 rounded-lg border bg-card text-sm font-semibold text-brand transition duration-300 active:scale-97 sm:w-auto sm:pr-4 sm:pl-3 ${isWatched ? 'border-star hover:border-star-edge' : 'border-line hover:border-brand'}`}
    >
      <span className="absolute inset-0 overflow-hidden rounded-[inherit]">
        <span
          className={`absolute top-1/2 left-6 -mt-48 -ml-48 size-96 rounded-full bg-star-tint transition-transform duration-500 ease-out ${isWatched ? '' : 'scale-0'}`}
        />
      </span>
      <StarIcon isWatched={isWatched} className="size-[22px]" />
      <span className="relative grid overflow-hidden max-sm:sr-only">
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
