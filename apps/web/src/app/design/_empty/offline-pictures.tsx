import { Picture, wait } from '@/components/shared/picture';
import styles from './pictures.module.css';

const SPARKS = ['M120 30v-12', 'M108 34l-8-9', 'M132 34l8-9'];

export function Squiggle() {
  return (
    <Picture>
      <path
        d={`M72 48${'q8 -12 16 0t16 0'.repeat(3)}`}
        strokeWidth={5}
        pathLength={1}
        className={`stroke-line ${styles.draw}`}
      />
    </Picture>
  );
}

export function Unplugged() {
  return (
    <Picture>
      <g className={styles.pullLeft}>
        <path d="M8 74c26 0 20-26 46-26h10" strokeWidth={4} className="stroke-muted/50" />
        <rect x={62} y={32} width={30} height={32} rx={8} className="fill-brand" />
        <path d="M94 41h11M94 55h11" strokeWidth={4} className="stroke-brand" />
      </g>
      <g className={styles.pullRight}>
        <path d="M232 22c-26 0-20 26-46 26h-10" strokeWidth={4} className="stroke-muted/50" />
        <rect x={138} y={28} width={40} height={40} rx={10} className="fill-card stroke-brand" />
        <path d="M145 41h9M145 55h9" strokeWidth={4} className="stroke-brand" />
      </g>
      {SPARKS.map((d) => (
        <path key={d} d={d} className={`stroke-star ${styles.flash}`} style={wait(520)} />
      ))}
    </Picture>
  );
}

export function Signal() {
  const arcs = ['M106 64a20 20 0 0 1 28 0', 'M92 50a40 40 0 0 1 56 0', 'M78 36a60 60 0 0 1 84 0'];
  return (
    <Picture>
      {arcs.map((d, index) => (
        <g key={d} strokeWidth={6}>
          <path d={d} className="stroke-line" />
          <path d={d} className={`stroke-gain ${styles.light}`} style={wait(index * 160)} />
        </g>
      ))}
      <circle cx={120} cy={80} r={6} className="fill-muted/60" />
      <path
        d="M84 12l72 76"
        strokeWidth={5}
        pathLength={1}
        className={`stroke-loss ${styles.draw}`}
        style={wait(800)}
      />
    </Picture>
  );
}

export function FlatLine() {
  const line = 'M4 48h48l8-10 8 10h8l10-34 14 62 10-28h126';
  return (
    <Picture>
      <path d={line} strokeWidth={3} className="stroke-line" />
      <path d={line} strokeWidth={3} pathLength={1} className={`stroke-gain ${styles.drawSlow}`} />
      <circle cx={236} cy={48} r={5} className={`fill-gain ${styles.pop}`} style={wait(1200)} />
    </Picture>
  );
}
