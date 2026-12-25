'use client';

import type { Quote, Stock } from '@mini-trading/shared';
import { useChart, useQuote, useStocks } from '@mini-trading/shared/client';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { LivePrice } from '@/components/shared/live-price';
import { ChartSkeleton } from '@/components/stock-detail/chart-skeleton';
import { PriceChart } from '@/components/stock-detail/price-chart';
import { Message } from '@/components/ui/message';
import { Skeleton } from '@/components/ui/skeleton';
import { ChoiceRow } from '../choice-row';
import { InTheApp } from '../section';
import { SourceLink } from '../source-link';
import { LOOKS, PLACES, SPEEDS, type Look, type Place, type Speed } from './choices';
import { PeriodTabs } from './period-tabs';

const TRENDS = { up: 'var(--gain)', down: 'var(--loss)', flat: 'var(--muted)' };
const WIDTHS: Record<Place, string> = {
  middle: 'mx-auto max-w-105',
  left: 'max-w-105',
  wide: '',
  above: 'max-w-105',
  price: 'w-full max-w-80',
};

export function PeriodDemos() {
  const { stocks, isError, refetch } = useStocks();
  const stock = stocks?.[0];
  if (stock) return <TabChoices stock={stock} />;
  if (isError) return <Message title="Couldn't load the chart" button={{ onPress: refetch }} />;
  return <Skeleton className="h-120 rounded-card" />;
}

function TabChoices({ stock }: { stock: Stock }) {
  const [look, setLook] = useState<Look>('wash');
  const [speed, setSpeed] = useState<Speed>('smooth');
  const [place, setPlace] = useState<Place>('middle');
  const quote = useQuote(stock);
  const chart = useChart(quote);
  const trend = { '--trend': TRENDS[chart.change?.direction ?? 'flat'] } as CSSProperties;

  return (
    <div style={trend} className="grid gap-6">
      <div className="grid gap-5 md:grid-cols-2">
        <ChoiceRow
          title="Movement"
          choices={SPEEDS}
          used="smooth"
          chosen={speed}
          onChoose={setSpeed}
        />
        <ChoiceRow
          title="Place"
          choices={PLACES}
          used="middle"
          chosen={place}
          onChoose={setPlace}
        />
      </div>
      <TabPreview
        stock={stock}
        quote={quote}
        chart={chart}
        place={place}
        tabs={<PeriodTabs look={look} speed={speed} />}
      />
      <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {LOOKS.map(({ id, name, about, source }) => (
          <li
            key={id}
            className={`flex flex-col gap-1 rounded-xl border bg-card p-4 ${id === look ? 'border-brand ring-1 ring-brand' : 'border-line'}`}
          >
            <div className="pb-2">
              <PeriodTabs look={id} speed={speed} onPress={() => setLook(id)} />
            </div>
            <h3 className="flex items-center gap-2 font-semibold">
              {name} {id === 'wash' && <InTheApp />}
            </h3>
            <p className="grow text-sm text-muted">{about}</p>
            {source && <SourceLink source={source} />}
          </li>
        ))}
      </ul>
    </div>
  );
}

interface TabPreviewProps {
  stock: Stock;
  quote: Quote;
  chart: ReturnType<typeof useChart>;
  place: Place;
  tabs: ReactNode;
}

function TabPreview({ stock, quote, chart, place, tabs }: TabPreviewProps) {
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
