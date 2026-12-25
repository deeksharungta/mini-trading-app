import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from '@/components/shared/icon';

interface StockLayoutProps {
  header: ReactNode;
  panel: ReactNode;
  facts: ReactNode;
}

// The two halves of one card. The top half fills most of the screen, so the chart can be tall.
const CARD = '-mx-4 bg-card split:mx-0 split:border-x split:border-line';

export function StockLayout({ header, panel, facts }: StockLayoutProps) {
  return (
    <article className="h-full bg-card split:bg-page">
      {/* Leaves the top of the facts in view, so people know to scroll. */}
      <div className="flex flex-col gap-4 px-4 pt-4 split:min-h-5/6 lg:gap-5 lg:px-8 lg:pt-6">
        <div className="flex items-center gap-3 @container lg:gap-4">
          <Link
            href="/"
            scroll={false}
            aria-label="Back to all stocks"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-card text-brand transition-transform active:scale-90 split:hidden"
          >
            <Icon name="back" />
          </Link>
          {header}
        </div>
        <div className={`flex flex-1 flex-col split:rounded-t-card split:border-t ${CARD}`}>
          {panel}
        </div>
      </div>
      <div className="px-4 pb-8 lg:px-8">
        <div className={`px-4 pt-6 split:rounded-b-card split:border-b split:pb-7 lg:px-7 ${CARD}`}>
          {facts}
        </div>
      </div>
    </article>
  );
}
