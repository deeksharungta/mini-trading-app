'use client';

import { useState } from 'react';
import { ListTabs, type ListTab } from '@/components/stock-list/list-tabs';
import styles from './_tried/tried.module.css';
import { ExampleRows } from './example-rows';
import { Dropped, InTheApp } from './section';

const WATCHED = 3;
const WAYS = [
  { name: 'Gentle', about: 'Rows ease in over 300ms.', className: '', isUsed: true },
  {
    name: 'Sharp',
    about: 'The same 300ms, but most of it happens at the start. It felt rushed.',
    className: styles.sharp,
    isUsed: false,
  },
  {
    name: 'At once',
    about: 'Suggested by an animation skill. The list felt flat without it.',
    className: styles.still,
    isUsed: false,
  },
];

export function ListDemo() {
  const [tab, setTab] = useState<ListTab>('all');
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {WAYS.map(({ name, about, className, isUsed }) => (
        <li key={name}>
          <div className="overflow-hidden rounded-card border border-line bg-card">
            <ListTabs selected={tab} onSelect={setTab} watchlistCount={WATCHED} />
            <div className={`h-96 border-t border-line ${className}`}>
              <ExampleRows key={tab} count={tab === 'all' ? undefined : WATCHED} />
            </div>
          </div>
          <h3 className="flex items-center gap-2 pt-3 font-semibold">
            {name} {isUsed ? <InTheApp /> : <Dropped />}
          </h3>
          <p className="text-sm text-muted">{about}</p>
        </li>
      ))}
    </ul>
  );
}
