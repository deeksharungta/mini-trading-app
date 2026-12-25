'use client';

import { TAB_ICONS, type TabName } from '@mini-trading/shared/client';
import { useState, type CSSProperties } from 'react';
import { ChoiceRow } from '../choice-row';
import { ExampleRows } from '../example-rows';
import { InTheApp } from '../section';
import { SourceLink } from '../source-link';
import { BARS, ICON_STYLES, type BarLook, type IconStyle } from './bars';
import styles from './bars.module.css';
import { TabArt } from './tab-art';

const TABS = Object.keys(TAB_ICONS) as TabName[];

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

interface BottomBarProps {
  name: string;
  look: BarLook;
  icons: IconStyle;
  tab: TabName;
  onChoose: (tab: TabName) => void;
}

function BottomBar({ name, look, icons, tab, onChoose }: BottomBarProps) {
  const position = { '--index': TABS.indexOf(tab) } as CSSProperties;
  return (
    <div
      role="group"
      aria-label={`${name} bar`}
      style={position}
      className={`${styles.bar} ${styles[look]}`}
    >
      <span className={styles.mark} />
      {TABS.map((option) => (
        <button
          key={option}
          onClick={() => onChoose(option)}
          aria-pressed={option === tab}
          className={styles.tab}
        >
          <TabArt name={option} look={icons} isOn={option === tab} />
          <span className={styles.label}>{option}</span>
        </button>
      ))}
    </div>
  );
}
