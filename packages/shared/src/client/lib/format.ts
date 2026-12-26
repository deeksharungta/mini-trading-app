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

// With two decimals, a price under a cent would show as $0.00.
function decimalsFor(price: number) {
  'worklet';
  return price > 0 && price < 1 ? 4 : 2;
}

// The mobile chart calls this on the UI thread, which needs 'worklet' and can't share an Intl formatter.
export function formatNumber(value: number, decimals?: number) {
  'worklet';
  return value.toFixed(decimals ?? decimalsFor(value)).replace(/\B(?=(\d{3})+\.)/g, ',');
}

export const formatPrice = (price: number) => `$${formatNumber(price)}`;

const UNITS = [
  { size: 1e12, letter: 'T' },
  { size: 1e9, letter: 'B' },
  { size: 1e6, letter: 'M' },
  { size: 1e3, letter: 'K' },
];

export function formatLarge(value: number) {
  const unit = UNITS.find(({ size }) => value >= size);
  return unit ? `${formatNumber(value / unit.size, 2)}${unit.letter}` : String(Math.round(value));
}

export const formatPercent = (percent: number) => `${formatNumber(Math.abs(percent), 2)}%`;

export const changeText = ({ direction, percent }: Change) =>
  `${direction} ${formatPercent(percent)}`;

export function formatAmount(amount: number, price: number) {
  const size = formatNumber(Math.abs(amount), decimalsFor(price));
  if (Number(size) === 0) return `$${size}`;
  return `${amount > 0 ? '+' : '−'}$${size}`;
}

// A change too small to show doesn't flash.
export function priceFlash(before: number, after: number) {
  if (formatPrice(before) === formatPrice(after)) return undefined;
  return after > before ? 'gain' : 'loss';
}

export const SHORT_TEXT = 130;

// Cuts a long text after a whole word. The rest starts with what was left out, such as a comma.
export function splitText(text: string, length = SHORT_TEXT) {
  if (text.length <= length) return { start: text, rest: '' };
  const start = text.slice(0, length).replace(/[,.]?\s\S*$/, '');
  return { start, rest: text.slice(start.length) };
}
