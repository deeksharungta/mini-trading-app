'use client';

import { logoUrl } from '@mini-trading/shared/client';
import Image from 'next/image';
import { useState } from 'react';

export function StockLogo({ symbol, className }: { symbol: string; className: string }) {
  const [hasFailed, setHasFailed] = useState(false);
  return (
    <span
      data-logo
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-tint font-semibold text-brand after:absolute after:inset-0 after:rounded-full after:inset-ring after:inset-ring-brand/12 ${className}`}
    >
      {hasFailed ? (
        symbol[0]
      ) : (
        <Image
          src={logoUrl(symbol)}
          alt=""
          fill
          // Elbstream's free plan needs the logos to come straight from its servers.
          unoptimized
          onError={() => setHasFailed(true)}
        />
      )}
    </span>
  );
}
