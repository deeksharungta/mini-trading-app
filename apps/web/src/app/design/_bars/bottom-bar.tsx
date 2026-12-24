import { TAB_ICONS, type TabName } from '@mini-trading/shared/client';
import type { CSSProperties } from 'react';
import type { BarLook, IconStyle } from './bars';
import styles from './bars.module.css';
import { TabArt } from './tab-art';

const TABS = Object.keys(TAB_ICONS) as TabName[];

interface BottomBarProps {
  name: string;
  look: BarLook;
  icons: IconStyle;
  tab: TabName;
  onChoose: (tab: TabName) => void;
}

export function BottomBar({ name, look, icons, tab, onChoose }: BottomBarProps) {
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
