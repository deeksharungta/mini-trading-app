import type { Stock } from '@mini-trading/shared';
import { useChart, useQuote } from '@mini-trading/shared/client';
import { useState, type CSSProperties } from 'react';
import { InTheApp } from '../section';
import { SourceLink } from '../source-link';
import { ChoiceRow } from '../choice-row';
import { LOOKS, PLACES, SPEEDS, type Look, type Place, type Speed } from './choices';
import { PeriodTabs } from './period-tabs';
import { TabPreview } from './tab-preview';

const TRENDS = { up: 'var(--gain)', down: 'var(--loss)', flat: 'var(--muted)' };

export function TabChoices({ stock }: { stock: Stock }) {
  const [look, setLook] = useState<Look>('solid');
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
              {name} {id === 'solid' && <InTheApp />}
            </h3>
            <p className="grow text-sm text-muted">{about}</p>
            {source && <SourceLink source={source} />}
          </li>
        ))}
      </ul>
    </div>
  );
}
