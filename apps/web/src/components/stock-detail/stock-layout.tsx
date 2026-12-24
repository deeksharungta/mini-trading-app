import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from '@/components/shared/icon';

export function StockLayout({ header, panel }: { header: ReactNode; panel: ReactNode }) {
  return (
    <article className="flex h-full flex-col gap-4 bg-card p-4 split:bg-page lg:gap-5 lg:p-8 lg:pt-6">
      <div className="flex items-center gap-3 lg:gap-4">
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
      {panel}
    </article>
  );
}
