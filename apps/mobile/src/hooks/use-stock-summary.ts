import type { Stock } from '@mini-trading/shared';
import { changeBetween, formatPercent, formatPrice, useQuote } from '@mini-trading/shared/client';
import { useIsFocused } from '@react-navigation/native';

export function useStockSummary(stock: Stock) {
  // A list stays mounted under an open stock page.
  const quote = useQuote(stock, !useIsFocused());
  const change = changeBetween(quote.previousClose, quote.price);
  const label = `${stock.name}, ${formatPrice(quote.price)}, ${change.direction} ${formatPercent(change.percent)} today`;
  return { quote, change, label };
}
