import type { Direction } from '@mini-trading/shared/client';
import type { ReactNode } from 'react';
import { ChartTypeButton } from './chart-type-button';
import { PeriodSwitcher } from './period-switcher';

interface PanelLayoutProps {
  price: ReactNode;
  stats: ReactNode;
  chart: ReactNode;
  direction?: Direction;
}

export function PanelLayout({ price, stats, chart, direction = 'flat' }: PanelLayoutProps) {
  return (
    <div className="flex flex-1 flex-col @container md:pt-5 md:pb-4 lg:pt-6 lg:pb-5">
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4 px-4 lg:px-7">
        <div>{price}</div>
        {/* On a phone, the key numbers below already show these. */}
        <div className="hidden split:block">{stats}</div>
      </div>
      <div className="relative my-3.5 min-h-70 flex-1 split:min-h-50">
        <div className="absolute inset-y-0 right-3 left-1 lg:left-4">{chart}</div>
      </div>
      <div className="mx-3 flex items-center lg:mx-auto">
        <PeriodSwitcher direction={direction} />
        <ChartTypeButton />
      </div>
    </div>
  );
}
