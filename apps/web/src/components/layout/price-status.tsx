'use client';

import { usePriceStatus, type PriceStatus as Status } from '@mini-trading/shared/client';

const DOT_COLORS: Record<Status, string> = {
  live: 'bg-gain ring-gain/15',
  simulated: 'bg-muted ring-muted/15',
  connecting: 'bg-star ring-star/20',
  reconnecting: 'bg-star ring-star/20',
  offline: 'bg-loss ring-loss/15',
};

export function PriceStatus() {
  const { status, label } = usePriceStatus();
  return (
    <p role="status" className="flex items-center gap-2 text-label text-muted">
      <span className={`size-2 shrink-0 rounded-full ring-3 ${DOT_COLORS[status]}`} />
      {label}
    </p>
  );
}
