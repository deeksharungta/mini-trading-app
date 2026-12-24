import { StockLogo } from '@/components/shared/stock-logo';
import { Picture, Star, wait } from './picture';
import styles from './pictures.module.css';

const TIPS = [
  { x: 120, y: 14 },
  { x: 153, y: 38 },
  { x: 140, y: 77 },
  { x: 100, y: 77 },
  { x: 87, y: 38 },
];
const FALLING = [
  { x: 60, size: 22, delay: 240 },
  { x: 88, size: 28, delay: 60 },
  { x: 121, size: 34, delay: 360 },
  { x: 154, size: 26, delay: 0 },
  { x: 182, size: 22, delay: 160 },
];
const LOGOS = [
  { symbol: 'AAPL', angle: 0 },
  { symbol: 'NVDA', angle: 120 },
  { symbol: 'AMZN', angle: 240 },
];

export function Tap() {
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
      <path d="M192 52l6 22 5-8 9-3z" className={`fill-brand stroke-card ${styles.pointer}`} />
    </Picture>
  );
}

export function Coin() {
  return (
    <Picture>
      <ellipse cx={120} cy={90} rx={26} ry={3} className="fill-tint" />
      <Star x={120} y={44} size={72} isOutline className={styles.coinBack} />
      <Star x={120} y={44} size={72} className={styles.coinFront} />
    </Picture>
  );
}

export function Constellation() {
  return (
    <Picture>
      <Star x={120} y={48} size={84} className={styles.fadeIn} style={wait(1000)} />
      <Star
        x={120}
        y={48}
        size={84}
        isOutline
        className={`fill-none stroke-star ${styles.draw}`}
        style={wait(350)}
      />
      {TIPS.map(({ x, y }, index) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r={4}
          className={`fill-star ${styles.pop}`}
          style={wait(index * 80)}
        />
      ))}
    </Picture>
  );
}

export function Falling() {
  return (
    <Picture>
      <path d="M32 88h176" className="stroke-line" />
      {FALLING.map(({ x, size, delay }) => (
        <Star
          key={x}
          x={x}
          y={88 - size / 2}
          size={size}
          className={styles.fall}
          style={wait(delay)}
        />
      ))}
    </Picture>
  );
}

export function OneByOne() {
  return (
    <Picture>
      {[14, 48, 82].map((y, index) => (
        <g key={y}>
          <circle cx={58} cy={y} r={11} className="fill-tint" />
          <path d={`M82 ${y}h${[62, 44, 54][index]}`} strokeWidth={8} className="stroke-line" />
          <Star x={186} y={y} size={24} isOutline />
          <Star x={186} y={y} size={24} className={styles.pop} style={wait(250 + index * 260)} />
        </g>
      ))}
    </Picture>
  );
}

export function Orbit() {
  return (
    <div aria-hidden="true" className="relative mb-6 grid h-24 w-60 place-items-center">
      <span className="absolute size-24 rounded-full border-2 border-dashed border-line" />
      <svg viewBox="0 0 48 48" fill="none" className="size-12">
        <Star x={24} y={24} size={44} className={styles.pop} />
      </svg>
      <div className={`absolute size-24 ${styles.turn}`}>
        {LOGOS.map(({ symbol, angle }) => (
          <span key={symbol} className="absolute inset-0" style={{ rotate: `${angle}deg` }}>
            <span
              className="absolute -top-3.5 left-1/2 -ml-3.5 block"
              style={{ rotate: `-${angle}deg` }}
            >
              <span className={`block ${styles.turnBack}`}>
                <StockLogo symbol={symbol} className="size-7" />
              </span>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
