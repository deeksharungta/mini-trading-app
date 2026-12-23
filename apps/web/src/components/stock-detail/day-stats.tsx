import type { Quote } from '@mini-trading/shared';
import { formatPrice } from '@mini-trading/shared/client';

export function DayStats({ quote }: { quote: Quote }) {
  const stats = [
    { label: 'Previous close', price: quote.previousClose },
    { label: 'High', price: quote.high },
    { label: 'Low', price: quote.low },
  ];
  return (
    <dl className="flex flex-wrap gap-x-4 gap-y-2 divide-x divide-line lg:gap-x-6">
      {stats.map(({ label, price }) => (
        <div key={label} className="pr-4 whitespace-nowrap last:pr-0 lg:pr-6">
          <dt className="text-label text-muted">{label}</dt>
          <dd className="mt-0.5 text-stat font-semibold">{formatPrice(price)}</dd>
        </div>
      ))}
    </dl>
  );
}
