import { Picture, wait } from '@/components/shared/picture';
import styles from './pictures.module.css';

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
