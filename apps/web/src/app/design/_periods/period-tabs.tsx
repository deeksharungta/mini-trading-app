import { PERIODS } from '@mini-trading/shared';
import { usePeriod } from '@mini-trading/shared/client';
import type { CSSProperties } from 'react';
import { FULL_NAMES, type Look, type Speed } from './choices';
import styles from './tabs.module.css';

interface PeriodTabsProps {
  look: Look;
  speed: Speed;
  onPress?: () => void;
}

export function PeriodTabs({ look, speed, onPress }: PeriodTabsProps) {
  const { period, setPeriod } = usePeriod();
  const position = { '--index': PERIODS.indexOf(period) } as CSSProperties;

  return (
    <div
      role="group"
      aria-label="Chart period"
      style={position}
      className={`${styles.tabs} ${styles[look]} ${styles[speed]}`}
    >
      {look === 'trail' && <span className={`${styles.mark} ${styles.follower}`} />}
      <span className={styles.mark} />
      {PERIODS.map((option) => (
        <button
          key={option}
          onClick={() => {
            setPeriod(option);
            onPress?.();
          }}
          aria-pressed={option === period}
          className={styles.tab}
        >
          {look === 'name' ? (
            <>
              <span className={styles.short}>{option}</span>
              <span className={styles.full}>{FULL_NAMES[option]}</span>
            </>
          ) : (
            option
          )}
        </button>
      ))}
      {look === 'pass' && (
        <div aria-hidden="true" className={styles.cover}>
          {PERIODS.map((option) => (
            <span key={option}>{option}</span>
          ))}
        </div>
      )}
    </div>
  );
}
