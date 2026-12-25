import { formatNumber, type PriceLabel } from '@mini-trading/shared/client';

interface PriceLabelsProps {
  labels: PriceLabel[];
  isZooming: boolean;
}

export function PriceLabels({ labels, isZooming }: PriceLabelsProps) {
  return (
    <div
      className={`relative h-full text-axis text-ink/40 transition-opacity duration-200 ${isZooming ? 'opacity-0' : ''}`}
    >
      {labels.map(({ price, position, isShown }) => (
        <span
          key={price}
          aria-hidden={!isShown}
          className="absolute -translate-y-1/2 transition-opacity duration-200 aria-hidden:opacity-0"
          style={{ top: `${position * 100}%` }}
        >
          {formatNumber(price)}
        </span>
      ))}
    </div>
  );
}
