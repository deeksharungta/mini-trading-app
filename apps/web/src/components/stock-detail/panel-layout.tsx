import type { Direction } from '@mini-trading/shared/client';
import type { ReactNode } from 'react';
import { PeriodSwitcher } from './period-switcher';

interface PanelLayoutProps {
  price: ReactNode;
  stats: ReactNode;
  chart: ReactNode;
  direction?: Direction;
}

export function PanelLayout({ price, stats, chart, direction = 'flat' }: PanelLayoutProps) {
  return (
    <div className="flex flex-1 flex-col rounded-card border border-line bg-card pt-5 pb-4 lg:min-h-0 lg:pt-6 lg:pb-5">
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4 px-4 lg:px-7">
        <div>{price}</div>
        {stats}
      </div>
      <div className="my-3.5 h-70 pr-3 pl-1 md:h-110 lg:h-auto lg:min-h-0 lg:flex-1 lg:pl-4">
        {chart}
      </div>
      <PeriodSwitcher direction={direction} />
    </div>
  );
}
