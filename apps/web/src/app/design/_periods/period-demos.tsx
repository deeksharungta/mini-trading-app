'use client';

import { useStocks } from '@mini-trading/shared/client';
import { useState } from 'react';
import { LoadError } from '@/components/shared/load-error';
import { Skeleton } from '@/components/shared/skeleton';
import { InTheApp } from '../section';
import { ChoiceRow } from './choice-row';
import { LOOKS, PLACES, SPEEDS, type Look, type Place, type Speed } from './choices';
import { PeriodTabs } from './period-tabs';
import { TabPreview } from './tab-preview';

export function PeriodDemos() {
  const { stocks, isError, refetch } = useStocks();
  const [look, setLook] = useState<Look>('pill');
  const [speed, setSpeed] = useState<Speed>('now');
  const [place, setPlace] = useState<Place>('middle');
  const stock = stocks?.[0];

  return (
    <>
      <div className="grid gap-5 md:grid-cols-2">
        <ChoiceRow
          title="Movement"
          choices={SPEEDS}
          used="now"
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
      {isError && !stock && <LoadError title="Couldn't load the chart" onRetry={refetch} />}
      {!isError && !stock && <Skeleton className="h-120 rounded-card" />}
      {stock && (
        <TabPreview stock={stock} place={place} tabs={<PeriodTabs look={look} speed={speed} />} />
      )}
      <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {LOOKS.map(({ id, name, about }) => (
          <li
            key={id}
            className={`flex flex-col gap-1 rounded-xl border bg-card p-4 ${id === look ? 'border-brand ring-1 ring-brand' : 'border-line'}`}
          >
            <div className="pb-2">
              <PeriodTabs look={id} speed={speed} onPress={() => setLook(id)} />
            </div>
            <h3 className="flex items-center gap-2 font-semibold">
              {name} {id === 'pill' && <InTheApp />}
            </h3>
            <p className="text-sm text-muted">{about}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
