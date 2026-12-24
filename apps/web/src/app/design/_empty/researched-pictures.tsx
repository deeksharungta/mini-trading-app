import { Picture, wait } from '@/components/shared/picture';
import styles from './pictures.module.css';

export function CloudOff() {
  return (
    <Picture>
      {/* The cloud is from Lucide (ISC). */}
      <path
        d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"
        transform="translate(78 6) scale(3.5)"
        strokeWidth={1.15}
        className="stroke-muted/50"
      />
      <g strokeWidth={4}>
        <path d="M91 17l62 62" strokeWidth={14} className="stroke-card" />
        <path d="M89 15l66 66" pathLength={1} className={`stroke-brand ${styles.draw}`} />
      </g>
    </Picture>
  );
}

export function Hop() {
  return (
    <Picture>
      <path d="M30 78h180" strokeWidth={3} className="stroke-line" />
      <g strokeWidth={9} className={`stroke-muted/40 ${styles.approach}`}>
        <path d="M50 72v-10" />
        <path d="M86 72v-16" />
      </g>
      <circle cx={120} cy={69} r={8} className={`fill-gain ${styles.hop}`} />
    </Picture>
  );
}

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
