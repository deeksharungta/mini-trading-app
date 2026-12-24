import { Picture, wait } from '@/components/shared/picture';
import styles from './pictures.module.css';

export function Eyes() {
  return (
    <Picture>
      {[84, 156].map((x) => (
        <g key={x} className={styles.blink}>
          <ellipse cx={x} cy={48} rx={28} ry={34} className="fill-card stroke-muted/40" />
          <circle cx={x} cy={48} r={12} className={`fill-brand ${styles.look}`} />
        </g>
      ))}
    </Picture>
  );
}

export function Radar() {
  return (
    <Picture>
      {[14, 29, 44].map((radius) => (
        <circle key={radius} cx={120} cy={48} r={radius} className="stroke-line" />
      ))}
      <g className={styles.sweep}>
        <circle cx={120} cy={48} r={44} />
        <path d="M120 48V4A44 44 0 0 0 82 26z" className="fill-gain/15" />
        <path d="M120 48V4" className="stroke-gain" />
      </g>
      <circle cx={120} cy={48} r={3.5} className="fill-gain" />
      <circle cx={146} cy={34} r={4} className={`fill-muted ${styles.blip}`} style={wait(200)} />
      <circle cx={102} cy={70} r={4} className={`fill-muted ${styles.blip}`} style={wait(850)} />
    </Picture>
  );
}

export function TurnedCards() {
  return (
    <Picture>
      {[56, 120, 184].map((x, index) => (
        <g key={x}>
          <g className={styles.turnOver} style={wait(index * 180)}>
            <rect
              x={x - 25}
              y={12}
              width={50}
              height={72}
              rx={10}
              className="fill-card stroke-muted/40"
              strokeDasharray="5 5"
            />
            <path d={`M${x - 7} 48h14`} className="stroke-muted/50" />
          </g>
          <g className={styles.turnAway} style={wait(index * 180)}>
            <rect x={x - 25} y={12} width={50} height={72} rx={10} className="fill-brand" />
            <circle cx={x} cy={48} r={9} className="stroke-card/40" />
          </g>
        </g>
      ))}
    </Picture>
  );
}
