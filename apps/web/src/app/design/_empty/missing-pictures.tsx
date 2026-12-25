import { Picture, wait } from '@/components/ui/pictures';
import styles from './pictures.module.css';

const NUMBER =
  'M4 80H62V18L32 62H76M98 49C98 28 106 17 120 17S142 28 142 49S134 81 120 81S98 70 98 49M194 80V18L164 62H236';

export function NumberLine() {
  return (
    <Picture>
      <path d={NUMBER} strokeWidth={3} strokeDasharray="0.1 6" className="stroke-muted/50" />
      <path
        d={NUMBER}
        strokeWidth={3}
        pathLength={1}
        className={`stroke-gain ${styles.drawSlow}`}
      />
    </Picture>
  );
}

export function OffTheEdge() {
  return (
    <Picture>
      <path
        d="M12 66 40 50l22 8 28-26 24 10 32-22"
        strokeWidth={3}
        pathLength={1}
        className={`stroke-gain ${styles.draw}`}
      />
      <path d="M146 28v62" strokeDasharray="0.1 6" className="stroke-muted/50" />
      <circle cx={188} cy={84} r={6} className={`fill-gain ${styles.tumble}`} style={wait(620)} />
      <path d="M164 92h52" className="stroke-line" />
    </Picture>
  );
}

export function Torn() {
  return (
    <Picture>
      <g className={styles.tearLeft}>
        <path
          d="M116 20H34a12 12 0 0 0-12 12v32a12 12 0 0 0 12 12h76l8-12-10-11 11-12-9-10z"
          className="fill-card stroke-muted/40"
        />
        <circle cx={46} cy={48} r={12} className="fill-tint" />
        <path d="M70 43h26M70 55h14" strokeWidth={6} className="stroke-line" />
      </g>
      <g className={styles.tearRight}>
        <path
          d="M124 20h82a12 12 0 0 1 12 12v32a12 12 0 0 1-12 12h-88l8-12-10-11 11-12-9-10z"
          className="fill-card stroke-muted/40"
        />
        <path d="m140 56 14-10 12 6 14-14 12 6 12-10" className="stroke-gain" />
      </g>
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
