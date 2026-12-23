import { Button } from '@/components/shared/button';
import { Icon } from '@/components/shared/icon';
import { Message } from '@/components/shared/message';

export function EmptyWatchlist({ onBrowse }: { onBrowse: () => void }) {
  return (
    <Message title="Your watchlist is empty" picture={<StarredRow />}>
      <p>Star the stocks you follow, and their live prices will show up here.</p>
      <Button onClick={onBrowse}>Browse all stocks</Button>
    </Message>
  );
}

// A small drawing of a stock row with its star on, over two blank ones.
function StarredRow() {
  return (
    <div aria-hidden="true" className="relative mb-7 h-24 w-60">
      <div className="absolute inset-x-8 top-0 h-14 rounded-xl border border-line bg-card opacity-50" />
      <div className="absolute inset-x-4 top-3 h-14 rounded-xl border border-line bg-card opacity-80" />
      <div className="absolute inset-x-0 top-7 flex h-16 items-center gap-3 rounded-xl border border-line bg-card px-3.5 shadow-lg shadow-brand/5">
        <span className="size-9 rounded-full bg-tint" />
        <span className="space-y-2">
          <span className="block h-2.5 w-14 rounded-full bg-line" />
          <span className="block h-2 w-8 rounded-full bg-tint" />
        </span>
        <svg viewBox="0 0 56 24" fill="none" className="ml-auto h-6 w-14 text-gain">
          <path
            d="M1 19 9 14l7 4 9-9 8 4 9-8 6 3 7-6"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <Icon
          name="star"
          className="size-6 animate-star-pop fill-star text-star-edge [animation-delay:250ms] [animation-fill-mode:backwards]"
        />
      </div>
    </div>
  );
}
