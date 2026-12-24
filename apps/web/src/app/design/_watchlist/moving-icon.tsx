import { useLayoutEffect, useRef, type CSSProperties } from 'react';
import { StockLogo } from '@/components/shared/stock-logo';
import { Art, type ShapeName } from './art';
import { play, type Move } from './moves';

const wedge = (index: number) => {
  const corner = (turn: number) => {
    const angle = -Math.PI / 2 + ((index + turn) * 2 * Math.PI) / 5;
    return `${50 + 90 * Math.cos(angle)}% ${52 + 90 * Math.sin(angle)}%`;
  };
  return `polygon(50% 52%, ${corner(-0.52)}, ${corner(0)}, ${corner(0.52)})`;
};

const SPARK_COUNTS: Partial<Record<Move, number>> = { pop: 6, burst: 14, party: 9 };
const COPIES = [0, 1, 2, 3, 4];

function goldStyle(move: Move, isOn: boolean): CSSProperties {
  if (move === 'fill') return { clipPath: isOn ? 'inset(-10%)' : 'inset(100% -10% -10% -10%)' };
  if (move === 'flip') return { transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' };
  if (move === 'trace') {
    const opacity = isOn ? 1 : 0;
    return { strokeDasharray: 1, fillOpacity: opacity, strokeOpacity: opacity };
  }
  return { opacity: isOn ? 1 : 0 };
}

export function MovingIcon({ move, shape, isOn }: { move: Move; shape: ShapeName; isOn: boolean }) {
  const wedges = move === 'pieces' ? [0, 1, 2, 3, 4].map(wedge) : [undefined];
  const isTurned = move === 'flip' && isOn;
  const icon = useRef<HTMLSpanElement>(null);
  const wasOn = useRef(isOn);

  useLayoutEffect(() => {
    if (wasOn.current === isOn) return;
    wasOn.current = isOn;
    play(move, icon.current!, isOn);
  }, [isOn, move]);

  return (
    <span ref={icon} className="relative block size-5.5" style={{ perspective: 120 }}>
      <span
        data-part="ring"
        className="absolute -inset-1 rounded-full border-2 border-star opacity-0"
      />
      {Array.from({ length: SPARK_COUNTS[move] ?? 0 }, (_, index) => (
        <span
          key={index}
          data-part="spark"
          className="absolute top-1/2 left-1/2 -m-0.5 size-1 rounded-full opacity-0"
          style={{ background: move === 'pop' ? 'var(--star)' : `hsl(${index * 47} 80% 62%)` }}
        />
      ))}
      {move === 'float' &&
        COPIES.map((index) => (
          <span key={index} data-part="copy" className="absolute inset-0 opacity-0">
            <Art shape={shape} isGold />
          </span>
        ))}
      {move === 'shop' && (
        <span data-part="chip" className="absolute inset-0 z-10 opacity-0">
          <StockLogo symbol="AAPL" className="size-full" />
        </span>
      )}
      <span
        data-part="turn"
        className="absolute inset-0 transform-3d"
        style={{ transform: isTurned ? 'rotateY(180deg)' : 'none' }}
      >
        <span data-part="front" className="absolute inset-0 backface-hidden">
          <Art shape={shape} />
        </span>
        {wedges.map((clipPath, index) => (
          <span
            key={index}
            data-part="gold"
            className="absolute inset-0"
            style={{ ...goldStyle(move, isOn), ...(clipPath && { clipPath }) }}
          >
            <Art shape={shape} isGold />
          </span>
        ))}
      </span>
    </span>
  );
}
