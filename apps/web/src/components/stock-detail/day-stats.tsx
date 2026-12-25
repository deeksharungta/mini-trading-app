import type { Quote } from '@mini-trading/shared';
import { formatPrice } from '@mini-trading/shared/client';

export function DayStats({ quote }: { quote: Quote }) {
  const stats = [
    { label: 'Previous close', price: quote.previousClose },
    { label: 'High', price: quote.high },
    { label: 'Low', price: quote.low },
  ];
  return (
    // The first line in each row is moved out of view, however the numbers wrap.
    <div className="overflow-hidden">
      <dl className="-ml-4.25 flex flex-wrap gap-y-2 lg:-ml-6.25">
        {stats.map(({ label, price }) => (
          <div
            key={label}
            className="border-l border-line px-4 whitespace-nowrap last:pr-0 lg:px-6"
          >
            <dt className="text-label text-muted">{label}</dt>
            <dd className="mt-0.5 text-stat font-semibold">{formatPrice(price)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
