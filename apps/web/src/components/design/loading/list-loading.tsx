import type { CSSProperties, ReactNode } from 'react';
import styles from './list-loaders.module.css';
import type { ListLoader } from './loaders';

const ROWS = [0, 1, 2, 3, 4, 5];
const BAR = 'block rounded bg-tint';

export function ListLoading({ loader }: { loader: ListLoader }) {
  const Shape = loader === 'progress' ? ProgressRow : BlockRow;
  const rows = ROWS.map((index) => (
    <Row key={index} index={index}>
      <Shape />
    </Row>
  ));

  if (loader === 'pulse') return <div className="animate-pulse">{rows}</div>;
  if (loader === 'current') {
    return (
      <div className="relative overflow-hidden">
        {rows}
        <div className={`absolute inset-y-0 w-1/2 skew-x-12 ${styles.shine}`} />
      </div>
    );
  }
  if (loader === 'roll') {
    return (
      <div className="h-96 overflow-hidden">
        <div className={styles.roll}>
          {rows}
          {rows}
        </div>
      </div>
    );
  }
  return <div>{rows}</div>;
}

function Row({ index, children }: { index: number; children: ReactNode }) {
  return (
    <div
      className={`flex h-16 items-center gap-3 overflow-hidden border-b border-line px-4 ${styles.row}`}
      style={{ '--row': index } as CSSProperties}
    >
      {children}
    </div>
  );
}

function BlockRow() {
  return (
    <>
      <span className="size-9 shrink-0 rounded-full bg-tint" />
      <span className="grid flex-1 gap-1.5">
        <span className={`${BAR} h-3.5 w-20`} />
        <span className={`${BAR} h-2.5 w-10`} />
      </span>
      <span className={`${BAR} h-3.5 w-14`} />
    </>
  );
}

function ProgressRow() {
  return (
    <span className="relative block h-10 flex-1 overflow-hidden rounded-lg bg-page">
      <span className={`absolute inset-0 rounded-lg bg-tint ${styles.progress}`} />
    </span>
  );
}
