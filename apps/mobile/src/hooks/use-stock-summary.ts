import type { Stock } from '@mini-trading/shared';
import { changeBetween, formatPercent, formatPrice, useQuote } from '@mini-trading/shared/client';

export function useStockSummary(stock: Stock) {
  const quote = useQuote(stock);
  const change = changeBetween(quote.previousClose, quote.price);
  const label = `${stock.name}, ${formatPrice(quote.price)}, ${change.direction} ${formatPercent(change.percent)} today`;
  return { quote, change, label };
}
