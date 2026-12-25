'use client';

import type { TabName } from '@mini-trading/shared/client';
import { useState } from 'react';
import { ChoiceRow } from '../choice-row';
import { ExampleRows } from '../example-rows';
import { InTheApp } from '../section';
import { SourceLink } from '../source-link';
import { BARS, ICON_STYLES, type IconStyle } from './bars';
import { BottomBar } from './bottom-bar';

const CHOICES = [{ id: 'own', name: 'A different one for each bar' }, ...ICON_STYLES] as const;

export function BarDemos() {
  const [tab, setTab] = useState<TabName>('Home');
  const [icons, setIcons] = useState<IconStyle | 'own'>('own');

  return (
    <div className="grid gap-6">
      <ChoiceRow title="Icons" choices={CHOICES} used="simple" chosen={icons} onChoose={setIcons} />
      <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {BARS.map(({ id, name, about, icons: own, source }) => (
          <li key={id} className="flex flex-col">
            <div className="relative h-64 overflow-hidden rounded-b-4xl border border-t-0 border-line bg-page">
              <div className="h-full scrollbar-none overflow-y-auto pb-24">
                <ExampleRows />
              </div>
              <BottomBar
                name={name}
                look={id}
                icons={icons === 'own' ? own : icons}
                tab={tab}
                onChoose={setTab}
              />
            </div>
            <h3 className="flex items-center gap-2 pt-3 font-semibold">
              {name} {id === 'glass' && <InTheApp />}
            </h3>
            <p className="text-sm text-muted">{about}</p>
            {source && <SourceLink source={source} />}
          </li>
        ))}
      </ul>
    </div>
  );
}
