import type { CSSProperties, ReactNode } from 'react';
import styles from './list-loaders.module.css';

const WAVE = `M0 8${'q6 -9 12 0t12 0'.repeat(8)}`;
const BEAT = 'M0 32H170l8 -5l7 5l9 -22l10 34l8 -12H400';

const LOGO = 'size-9 shrink-0 rounded-full bg-tint';
const BAR = 'block rounded bg-tint';

export function BlockRow() {
  return (
    <>
      <span className={LOGO} />
      <span className="grid flex-1 gap-1.5">
        <span className={`${BAR} h-3.5 w-20`} />
        <span className={`${BAR} h-2.5 w-10`} />
      </span>
      <span className={`${BAR} h-3.5 w-14`} />
    </>
  );
}

function Wave({ className }: { className: string }) {
  return (
    <span className={`block h-4 overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 192 16"
        fill="none"
        className={`h-4 w-48 max-w-none text-line ${styles.wave}`}
      >
        <path d={WAVE} stroke="currentColor" strokeWidth={3} />
      </svg>
    </span>
  );
}

export function WaveRow() {
  return (
    <>
      <span className={LOGO} />
      <span className="flex-1">
        <Wave className="w-24" />
      </span>
      <Wave className="w-12" />
    </>
  );
}

export function BeatRow() {
  return (
    <span className="relative -mx-4 block h-16 flex-1 overflow-hidden">
      <span className="absolute inset-x-0 top-1/2 h-0.5 bg-line" />
      <span className={`absolute inset-0 block bg-card ${styles.beat}`}>
        <svg viewBox="0 0 400 64" fill="none" preserveAspectRatio="none" className="size-full">
          <path d={BEAT} stroke="var(--gain)" strokeWidth={2} strokeLinejoin="round" />
        </svg>
      </span>
    </span>
  );
}

export function OutlineRow() {
  const line = { pathLength: 1, className: styles.outline };
  return (
    <svg
      viewBox="0 0 300 40"
      fill="none"
      stroke="var(--muted)"
      strokeWidth={1.5}
      className="h-10 w-full"
    >
      <circle cx={20} cy={20} r={17} {...line} />
      <rect x={52} y={6} width={90} height={12} rx={6} {...line} />
      <rect x={52} y={25} width={46} height={9} rx={4.5} {...line} />
      <rect x={236} y={13} width={62} height={13} rx={6.5} {...line} />
    </svg>
  );
}

function Dots({ count }: { count: number }) {
  return (
    <span className="flex gap-1.5">
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className={`size-2 rounded-full bg-muted/50 ${styles.dot}`}
          style={{ '--dot': index } as CSSProperties}
        />
      ))}
    </span>
  );
}

export function DotsRow() {
  return (
    <>
      <span className={LOGO} />
      <span className="flex-1">
        <Dots count={7} />
      </span>
      <Dots count={4} />
    </>
  );
}

export function ProgressRow() {
  return (
    <span className="relative block h-10 flex-1 overflow-hidden rounded-lg bg-page">
      <span className={`absolute inset-0 rounded-lg bg-tint ${styles.progress}`} />
    </span>
  );
}

export function Row({ index, children }: { index: number; children: ReactNode }) {
  return (
    <div
      className={`flex h-16 items-center gap-3 overflow-hidden border-b border-line px-4 ${styles.row}`}
      style={{ '--row': index } as CSSProperties}
    >
      {children}
    </div>
  );
}
