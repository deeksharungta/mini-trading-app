import { ICONS, TAB_ICONS, type TabName } from '@mini-trading/shared/client';
import type { IconStyle } from './bars';
import styles from './bars.module.css';

// Solid and home shapes from Heroicons (MIT, © Tailwind Labs), drawn on a 24 × 24 grid.
const HEROICONS = {
  Home: {
    outline:
      'm2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25',
    solid:
      'M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689ZM12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z',
  },
  Search: { outline: ICONS.search, solid: null },
  Watchlist: {
    outline: ICONS.star,
    solid:
      'M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z',
  },
};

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
