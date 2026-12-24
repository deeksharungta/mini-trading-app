const twoDecimals = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export type Direction = 'up' | 'down' | 'flat';

export interface Change {
  amount: number;
  percent: number;
  direction: Direction;
}

export function changeBetween(from: number, to: number): Change {
  const amount = to - from;
  const percent = (amount / from) * 100;
  // Below this, the percentage shows as 0.00%, so an arrow would be misleading.
  if (Math.abs(percent) < 0.005) return { amount, percent, direction: 'flat' };
  return { amount, percent, direction: percent > 0 ? 'up' : 'down' };
}

export const formatPrice = (price: number) => `$${twoDecimals.format(price)}`;

export const formatPercent = (percent: number) => `${twoDecimals.format(Math.abs(percent))}%`;

export function formatAmount(amount: number) {
  const price = formatPrice(Math.abs(amount));
  if (price === '$0.00') return price;
  return (amount > 0 ? '+' : '−') + price;
}

export function markChangedDigits(before: number, after: number) {
  const digitsBefore = formatPrice(before);
  const flash = after > before ? ('gain' as const) : ('loss' as const);
  return [...formatPrice(after)].map((digit, index) => ({
    digit,
    flash: digit === digitsBefore[index] ? undefined : flash,
  }));
}

// A change too small to show doesn't flash.
export function priceFlash(before: number, after: number) {
  if (formatPrice(before) === formatPrice(after)) return undefined;
  return after > before ? 'gain' : 'loss';
}
