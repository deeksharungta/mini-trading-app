import type { Quote, Stock } from '@mini-trading/shared';
import type { useChart } from '@mini-trading/shared/client';
import type { ReactNode } from 'react';
import { LivePrice } from '@/components/shared/live-price';
import { ChartSkeleton } from '@/components/stock-detail/chart-skeleton';
import { PriceChart } from '@/components/stock-detail/price-chart';
import type { Place } from './choices';

interface TabPreviewProps {
  stock: Stock;
  quote: Quote;
  chart: ReturnType<typeof useChart>;
  place: Place;
  tabs: ReactNode;
}

const WIDTHS: Record<Place, string> = {
  middle: 'mx-auto max-w-105',
  left: 'max-w-105',
  wide: '',
  above: 'max-w-105',
  price: 'w-full max-w-80',
};

export function TabPreview({ stock, quote, chart, place, tabs }: TabPreviewProps) {
  const { change } = chart;
  const placed = <div className={WIDTHS[place]}>{tabs}</div>;
  const isBelow = place !== 'above' && place !== 'price';

  return (
    <div className="grid gap-4 rounded-card border border-line bg-card py-5">
      <div className="flex flex-wrap items-center justify-between gap-4 px-4 lg:px-7">
        <LivePrice price={quote.price} className="text-price leading-none font-semibold" />
        {place === 'price' && placed}
      </div>
      {place === 'above' && <div className="px-4 lg:px-7">{placed}</div>}
      <div className="h-70 min-w-0 pr-3 pl-1 lg:pl-4">
        {change ? (
          <PriceChart name={stock.name} quote={quote} chart={chart} change={change} />
        ) : (
          <ChartSkeleton />
        )}
      </div>
      {isBelow && <div className="px-3 lg:px-7">{placed}</div>}
    </div>
  );
}
