import type { Period, Stock } from '@mini-trading/shared';
import { formatPercent, formatPrice, PERIOD_INFO, type Change } from '@mini-trading/shared/client';

export function stockLabel(stock: Stock, price: number, period: Period, change?: Change) {
  const text = `${stock.name}, ${formatPrice(price)}`;
  if (!change) return text;
  return `${text}, ${change.direction} ${formatPercent(change.percent)} ${PERIOD_INFO[period].label}`;
}
