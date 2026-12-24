import { formatNumber, type PriceLabel } from '@mini-trading/shared/client';

export function PriceLabels({ labels, isHidden }: { labels: PriceLabel[]; isHidden: boolean }) {
  return (
    <div
      className={`relative h-full font-mono text-xs text-ink/40 transition-opacity duration-200 ${isHidden ? 'opacity-0' : ''}`}
    >
      {labels.map(({ price, position }) => (
        <span
          key={price}
          className="absolute -translate-y-1/2"
          style={{ top: `${position * 100}%` }}
        >
          {formatNumber(price)}
        </span>
      ))}
    </div>
  );
}
