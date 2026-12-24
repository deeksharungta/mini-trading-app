import { Picture, wait } from './picture';
import styles from './pictures.module.css';

const LETTERS = [0, 1, 2, 3, 4];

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

export function Refused() {
  return (
    <Picture>
      <g className={styles.shake}>
        <rect x={24} y={24} width={192} height={48} rx={14} className="fill-card stroke-muted/40" />
        <circle cx={50} cy={46} r={8} className="stroke-brand" />
        <path d="m56 52 6 6" className="stroke-brand" />
        {LETTERS.map((index) => (
          <rect
            key={index}
            x={78 + index * 20}
            y={41}
            width={13}
            height={14}
            rx={4}
            className={`fill-muted/40 ${styles.type}`}
            style={wait(150 + index * 110)}
          />
        ))}
        <path d="M182 38v20" className={`stroke-gain ${styles.caret}`} />
      </g>
    </Picture>
  );
}
