import { formatNumber } from '@mini-trading/shared/client';

interface LivePriceLabelProps {
  price: number;
  // How far down the chart it sits, from 0 to 1.
  position: number;
  isZooming: boolean;
}

// Liveline's own label moves slower than its live dot, so the two drift apart during a zoom.
export function LivePriceLabel({ price, position, isZooming }: LivePriceLabelProps) {
  return (
    <div
      className={`absolute inset-0 ${isZooming ? '' : 'transition-transform duration-300 ease-out'}`}
      // Moving it down would push it past the end of the page and add a scrollbar.
      style={{ transform: `translateY(${(position - 1) * 100}%)` }}
    >
      <span className="absolute top-full -left-2 flex -translate-y-1/2 items-center rounded-full bg-brand px-2.5 py-1 font-mono text-xs text-card before:absolute before:-left-0.5 before:size-2.5 before:rotate-45 before:rounded-xs before:bg-brand">
        <span className="relative">{formatNumber(price)}</span>
      </span>
    </div>
  );
}
