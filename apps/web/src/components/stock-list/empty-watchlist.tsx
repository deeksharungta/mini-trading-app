import { DRAWINGS } from '@mini-trading/shared/client';
import { Button } from '@/components/shared/button';
import { CardStack } from '@/components/shared/card-stack';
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

export function StarredRow() {
  return (
    <CardStack logo={<span className="size-9 rounded-full bg-tint" />}>
      <svg viewBox="0 0 56 24" fill="none" className="ml-auto h-6 w-14 text-gain">
        <path
          d={DRAWINGS.chartLine}
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <Icon name="star" className="size-6 animate-star-land fill-star text-star-edge" />
    </CardStack>
  );
}
