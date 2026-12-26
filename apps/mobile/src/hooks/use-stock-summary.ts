import type { Period, Stock } from '@mini-trading/shared';
import {
  changeOver,
  changeText,
  formatPrice,
  PERIOD_INFO,
  useListHistory,
  useQuote,
} from '@mini-trading/shared/client';
import { useIsFocused } from '@react-navigation/native';

export function useStockSummary(stock: Stock, period: Period = '1D') {
  // A list stays mounted under an open stock page.
  const quote = useQuote(stock, !useIsFocused());
  const { points, isPending: isLoading } = useListHistory(stock.symbol, period);
  const change = changeOver(period, quote, points);
  const price = `${stock.name}, ${formatPrice(quote.price)}`;
  const label = change ? `${price}, ${changeText(change)} ${PERIOD_INFO[period].label}` : price;
  return { quote, change, isLoading, label };
}
