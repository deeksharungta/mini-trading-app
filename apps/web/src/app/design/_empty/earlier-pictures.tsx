import type { ReactNode } from 'react';
import { Icon } from '@/components/shared/icon';
import styles from './pictures.module.css';

const CHART_LINE = 'M1 19 9 14l7 4 9-9 8 4 9-8 6 3 7-6';

export function StarredRow() {
  return (
    <CardStack logo={<span className="size-9 rounded-full bg-tint" />}>
      <svg viewBox="0 0 56 24" fill="none" className="ml-auto h-6 w-14 text-gain">
        <path
          d={CHART_LINE}
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <Icon name="star" className={`size-6 fill-star text-star-edge ${styles.starLand}`} />
    </CardStack>
  );
}

// A row of company logos. The magnifier slides along it and stops at the empty place.
export function MissingLogo() {
  return (
    <svg viewBox="0 0 240 88" fill="none" aria-hidden="true" className="mb-6 h-22 w-60">
      <g className="fill-tint">
        <circle cx={18} cy={38} r={16} opacity={0.6} />
        <circle cx={66} cy={38} r={18} />
        <circle cx={174} cy={38} r={18} />
        <circle cx={222} cy={38} r={16} opacity={0.6} />
      </g>
      <g className="fill-muted/35">
        <path d="m18 31 7 12H11Z" opacity={0.6} />
        <path d="M58 40h4v6h-4zm6-6h4v12h-4zm6-5h4v17h-4z" />
        <path d="M174 29a9 9 0 0 1 9 9h-9zm-1 1v9h9a9 9 0 1 1-9-9" />
        <rect x={216} y={32} width={12} height={12} rx={3} opacity={0.6} />
      </g>
      <circle
        cx={120}
        cy={38}
        r={18}
        strokeWidth={2}
        strokeDasharray="5 4.4"
        strokeLinecap="round"
        className="stroke-muted/60"
      />
      <g className={styles.slide}>
        <path d="m142 60 16 16" strokeWidth={7} strokeLinecap="round" className="stroke-brand" />
        <circle cx={120} cy={38} r={30} strokeWidth={3} className="fill-card/40 stroke-brand" />
      </g>
    </svg>
  );
}

// The logo is missing, and the price line stops partway.
export function UnfinishedCard() {
  return (
    <CardStack
      logo={<span className="size-9 rounded-full border-2 border-dashed border-muted/60" />}
    >
      <svg
        viewBox="0 0 56 24"
        fill="none"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="ml-auto h-9 w-21"
      >
        <path d={CHART_LINE} strokeDasharray="0.1 3" className="stroke-muted/60" />
        <path
          d={CHART_LINE}
          pathLength={1}
          strokeDasharray="0.45 1"
          className={`stroke-gain ${styles.drawPart}`}
        />
      </svg>
    </CardStack>
  );
}

// A pile of stock cards, for the pictures on empty screens.
function CardStack({ logo, children }: { logo: ReactNode; children: ReactNode }) {
  return (
    <div aria-hidden="true" className="relative mb-7 h-24 w-60">
      <div className="absolute inset-x-8 top-0 h-14 rounded-xl border border-line bg-card opacity-50" />
      <div className="absolute inset-x-4 top-3 h-14 rounded-xl border border-line bg-card opacity-80" />
      <div className="absolute inset-x-0 top-7 flex h-16 items-center gap-3 rounded-xl border border-line bg-card px-3.5 shadow-lg shadow-brand/5">
        {logo}
        <span className="space-y-2">
          <span className="block h-2.5 w-14 rounded-full bg-line" />
          <span className="block h-2 w-8 rounded-full bg-tint" />
        </span>
        {children}
      </div>
    </div>
  );
}
