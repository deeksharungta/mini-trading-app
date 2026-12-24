import { Picture, wait } from '@/components/shared/picture';
import styles from './pictures.module.css';

export function LastPrice() {
  return (
    <Picture>
      <path
        d="M24 66l16-12 12 8 18-26 14 14 16-22 20 12"
        strokeWidth={4}
        pathLength={1}
        className={`stroke-muted/50 ${styles.draw}`}
      />
      <path
        d="M134 40h82"
        strokeWidth={4}
        strokeDasharray="1 11"
        className={`stroke-muted/50 ${styles.fadeIn}`}
        style={wait(800)}
      />
      <circle cx={120} cy={40} r={7} className={`fill-brand ${styles.pop}`} style={wait(600)} />
    </Picture>
  );
}

export function Trying() {
  return (
    <Picture>
      <rect x={52} y={18} width={34} height={60} rx={8} strokeWidth={4} className="stroke-brand" />
      <path d="M65 68h8" strokeWidth={4} className="stroke-brand" />
      {[108, 126, 144].map((x, index) => (
        <g key={x}>
          <circle cx={x} cy={48} r={4} className="fill-line" />
          {index < 2 && (
            <circle
              cx={x}
              cy={48}
              r={4}
              className={`fill-gain ${styles.light}`}
              style={wait(200 + index * 200)}
            />
          )}
        </g>
      ))}
      <g strokeWidth={4} className="stroke-muted/40">
        <rect x={164} y={24} width={40} height={20} rx={6} />
        <rect x={164} y={52} width={40} height={20} rx={6} />
        <path d="M174 34h1M174 62h1" />
      </g>
    </Picture>
  );
}

export function WaitingRows() {
  return (
    <Picture>
      {[14, 48, 82].map((y, index) => (
        <g key={y} opacity={1 - index * 0.32}>
          <g className={styles.fadeIn} style={wait(index * 150)}>
            <circle cx={62} cy={y} r={11} className="fill-line" />
            <path d={`M86 ${y - 5}h44M86 ${y + 6}h24`} strokeWidth={6} className="stroke-line" />
            <path d={`M164 ${y}h22`} strokeWidth={6} className="stroke-line" />
          </g>
        </g>
      ))}
    </Picture>
  );
}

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
