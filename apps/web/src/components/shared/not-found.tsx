import { DRAWINGS } from '@mini-trading/shared/client';
import Link from 'next/link';
import { buttonStyle } from './button';
import { CardStack } from './card-stack';
import { Message } from './message';

export function NotFound({ title, text }: { title: string; text: string }) {
  return (
    <Message title={title} picture={<UnfinishedCard />}>
      <p>{text}</p>
      <Link href="/" className={buttonStyle}>
        See all stocks
      </Link>
    </Message>
  );
}

// The logo is missing, and the price line stops partway.
export function UnfinishedCard() {
  return (
    <CardStack
      logo={<span className="size-9 rounded-full border-2 border-dashed border-muted/60" />}
    >
      <svg
        viewBox="0 0 56 24"
        fill="none"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="ml-auto h-9 w-21"
      >
        <path d={DRAWINGS.chartLine} strokeDasharray="0.1 3" className="stroke-muted/60" />
        <path
          d={DRAWINGS.chartLine}
          pathLength={1}
          strokeDasharray="0.45 1"
          className="animate-draw stroke-gain"
        />
      </svg>
    </CardStack>
  );
}
