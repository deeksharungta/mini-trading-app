import type { Stock } from '@mini-trading/shared';
import { changeBetween, useQuote } from '@mini-trading/shared/client';
import { useIsFocused } from '@react-navigation/native';
import { stockLabel } from '@/lib/stock-label';

export function useStockSummary(stock: Stock) {
  // A list stays mounted under an open stock page.
  const quote = useQuote(stock, !useIsFocused());
  const change = changeBetween(quote.previousClose, quote.price);
  return { quote, change, label: stockLabel(stock, quote.price, '1D', change) };
}
