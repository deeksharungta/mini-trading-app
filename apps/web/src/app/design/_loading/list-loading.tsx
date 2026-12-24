import type { ReactNode } from 'react';
import styles from './list-loaders.module.css';
import type { ListLoader } from './loaders';
import { BeatRow, BlockRow, DotsRow, OutlineRow, ProgressRow, Row, WaveRow } from './row-shapes';

const ROWS = [0, 1, 2, 3, 4, 5];
const ORBIT = [0, 72, 144, 216, 288];

const SHAPES: Partial<Record<ListLoader, () => ReactNode>> = {
  wave: WaveRow,
  beat: BeatRow,
  outline: OutlineRow,
  dots: DotsRow,
  progress: ProgressRow,
};

export function ListLoading({ loader }: { loader: ListLoader }) {
  if (loader === 'orbit') return <Orbit />;
  const Shape = SHAPES[loader] ?? BlockRow;
  const rows = ROWS.map((index) => (
    <Row key={index} index={index}>
      {loader === 'deal' ? (
        <div className={`flex flex-1 items-center gap-3 ${styles.deal}`}>
          <Shape />
        </div>
      ) : (
        <Shape />
      )}
    </Row>
  ));

  if (loader === 'pulse') return <div className="animate-pulse">{rows}</div>;
  if (loader === 'shimmer') {
    return (
      <div className="relative overflow-hidden">
        {rows}
        <Shine />
      </div>
    );
  }
  if (loader === 'scan') {
    return (
      <div className="relative overflow-hidden">
        {rows}
        <div className={`absolute inset-x-0 h-0.5 bg-gain ${styles.scan}`} />
      </div>
    );
  }
  if (loader === 'current') {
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

function Shine() {
  return <div className={`absolute inset-y-0 w-1/2 skew-x-12 ${styles.shine}`} />;
}

function Orbit() {
  return (
    <div className="grid h-96 place-items-center">
      <div className={`relative size-32 ${styles.orbit}`}>
        {ORBIT.map((angle, index) => (
          <span
            key={angle}
            className="absolute inset-0"
            style={{ transform: `rotate(${angle}deg)`, opacity: 0.35 + index * 0.15 }}
          >
            <span className="mx-auto block size-8 rounded-full bg-gain/40" />
          </span>
        ))}
      </div>
    </div>
  );
}
