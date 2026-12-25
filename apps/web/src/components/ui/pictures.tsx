import { DRAWINGS, ICONS } from '@mini-trading/shared/client';
import type { CSSProperties, ReactNode } from 'react';
import styles from './pictures.module.css';

const LETTERS = [0, 1, 2, 3, 4];
const ROUTE = 'M22 70C54 6 84 98 112 48S160 4 164 40S128 92 138 62S190 88 214 42';

export const wait = (ms: number) => ({ '--wait': `${ms}ms` }) as CSSProperties;

export function Picture({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 240 96"
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mb-6 h-24 w-60 overflow-visible"
    >
      {children}
    </svg>
  );
}

interface StarProps {
  x: number;
  y: number;
  size: number;
  isOutline?: boolean;
  className?: string;
  style?: CSSProperties;
}

// `x` and `y` are the star's center.
export function Star({ x, y, size, isOutline = false, className = '', style }: StarProps) {
  const scale = size / 24;
  return (
    <g transform={`translate(${x - size / 2} ${y - size / 2}) scale(${scale})`}>
      <path
        d={ICONS.star}
        pathLength={1}
        strokeWidth={2 / scale}
        style={style}
        className={`${isOutline ? 'fill-card stroke-muted/60' : 'fill-star stroke-star-edge'} ${className}`}
      />
    </g>
  );
}

// A pointer shows what to press.
export function TapTheStar() {
  return (
    <Picture>
      <rect x={20} y={20} width={200} height={56} rx={14} className="fill-card stroke-line" />
      <circle cx={48} cy={48} r={15} className="fill-tint" />
      <path d="M76 42h42M76 55h22" strokeWidth={7} className="stroke-line" />
      <Star x={190} y={48} size={28} isOutline />
      <Star x={190} y={48} size={28} className={styles.pop} style={wait(650)} />
      <circle
        cx={190}
        cy={48}
        r={22}
        className={`stroke-star ${styles.ripple}`}
        style={wait(650)}
      />
      <path d={DRAWINGS.pointer} className={`fill-brand stroke-card ${styles.pointer}`} />
    </Picture>
  );
}

// A search box that shakes its head.
export function HeadShake() {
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

// The rows that are missing, in grey.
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

// The live dot wanders off its chart.
export function LostDot() {
  return (
    <Picture>
      <path d={ROUTE} strokeDasharray="0.1 7" className="stroke-muted/60" />
      <circle cx={22} cy={70} r={5} className="fill-card stroke-muted/60" />
      <circle
        r={7}
        className={`fill-gain stroke-card ${styles.wander}`}
        style={{ offsetPath: `path('${ROUTE}')` }}
      />
    </Picture>
  );
}
