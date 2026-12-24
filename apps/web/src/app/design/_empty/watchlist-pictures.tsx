import { Picture, Star, wait } from '@/components/shared/picture';
import styles from './pictures.module.css';

const FALLING = [
  { x: 60, size: 22, delay: 240 },
  { x: 88, size: 28, delay: 60 },
  { x: 121, size: 34, delay: 360 },
  { x: 154, size: 26, delay: 0 },
  { x: 182, size: 22, delay: 160 },
];

export function Coin() {
  return (
    <Picture>
      <ellipse cx={120} cy={90} rx={26} ry={3} className="fill-tint" />
      <Star x={120} y={44} size={72} isOutline className={styles.coinBack} />
      <Star x={120} y={44} size={72} className={styles.coinFront} />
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
