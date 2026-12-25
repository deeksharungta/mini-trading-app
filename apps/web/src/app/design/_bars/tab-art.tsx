import { TAB_ICONS, type TabName } from '@mini-trading/shared/client';
import type { IconStyle } from './bars';
import styles from './bars.module.css';
import { HEROICONS } from './heroicons';

const ROUNDED = {
  Home: 'M4 11.6a3 3 0 0 1 1.1-2.3l5-4.1a3 3 0 0 1 3.8 0l5 4.1a3 3 0 0 1 1.1 2.3v5.9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z',
  Search: 'M17.5 10.75a6.75 6.75 0 1 1-13.5 0 6.75 6.75 0 0 1 13.5 0ZM15.7 15.7l4.8 4.8',
  Watchlist: HEROICONS.Watchlist.outline,
};

const SHARP = {
  Home: 'M3 11.5 12 4l9 7.5M5.5 9.5v11h13v-11M10 20.5v-6h4v6',
  Search: 'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0ZM15.1 15.1l5.9 5.9',
  Watchlist:
    'M12 3.3 14.29 9.64 21.04 9.86 15.71 14.01 17.58 20.49 12 16.7 6.42 20.49 8.29 14.01 2.96 9.86 9.71 9.64Z',
};

const SMILE = 'M9.25 15.5c1.6 1.2 3.9 1.2 5.5 0';
const DOTS = { Home: 'M12 13.25h.01', Search: 'M10.75 10.75h.01', Watchlist: 'M12 12.75h.01' };

interface TabArtProps {
  name: TabName;
  look: IconStyle;
  isOn: boolean;
}

export function TabArt({ name, look, isOn }: TabArtProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={styles.icon}
    >
      <Shape name={name} look={look} isOn={isOn} />
    </svg>
  );
}

function Shape({ name, look, isOn }: TabArtProps) {
  const { outline, solid } = HEROICONS[name];
  if (look === 'simple') {
    const icon = TAB_ICONS[name];
    return isOn && icon.solid ? (
      <path d={icon.solid} fill="currentColor" strokeWidth={1.9} />
    ) : (
      <path d={icon.outline} strokeWidth={isOn ? 2.9 : 1.9} />
    );
  }
  if (look === 'thin') {
    return <path d={SHARP[name]} strokeWidth={1.3} strokeLinejoin="miter" />;
  }
  if (look === 'soft') {
    return (
      <g strokeWidth={2.1}>
        <path d={ROUNDED[name]} />
        {name === 'Home' && <path d={SMILE} />}
      </g>
    );
  }
  if (look === 'duo') {
    return <path d={ROUNDED[name]} fill="currentColor" fillOpacity={isOn ? 0.28 : 0.1} />;
  }
  if (look === 'dot') {
    return (
      <>
        <path d={ROUNDED[name]} />
        <path d={DOTS[name]} strokeWidth={4.5} className={styles.dot} />
      </>
    );
  }
  if (solid && (isOn || look === 'solid')) {
    return <path d={solid} fill="currentColor" fillRule="evenodd" stroke="none" />;
  }
  return <path d={outline} strokeWidth={isOn || look === 'solid' ? 2.4 : 1.6} />;
}
