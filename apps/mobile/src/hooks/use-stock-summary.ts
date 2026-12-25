import type { Period, Stock } from '@mini-trading/shared';
import {
  changeBetween,
  formatPercent,
  formatPrice,
  PERIOD_INFO,
  useQuote,
  type Change,
} from '@mini-trading/shared/client';
import { useIsFocused } from '@react-navigation/native';

export function useStockSummary(stock: Stock) {
  // A list stays mounted under an open stock page.
  const quote = useQuote(stock, !useIsFocused());
  const change = changeBetween(quote.previousClose, quote.price);
  return { quote, change, label: stockLabel(stock, quote.price, '1D', change) };
}

// What a screen reader says for a stock.
export function stockLabel(stock: Stock, price: number, period: Period, change?: Change) {
  const text = `${stock.name}, ${formatPrice(price)}`;
  if (!change) return text;
  return `${text}, ${change.direction} ${formatPercent(change.percent)} ${PERIOD_INFO[period].label}`;
}
