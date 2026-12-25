import type { Quote } from '@mini-trading/shared';
import { isToday } from './market-day';
import type { Snapshot } from './schemas';

export function quoteFrom(
  symbol: string,
  { latestTrade, dailyBar, prevDailyBar }: Snapshot,
): Quote {
  const price = latestTrade.p;
  // Until a stock's first trade of the day, its daily bar is still from the last market day.
  if (!isToday(dailyBar.t)) {
    return { symbol, price, previousClose: dailyBar.c, high: price, low: price };
  }
  const high = Math.max(dailyBar.h, price);
  const low = Math.min(dailyBar.l, price);
  return { symbol, price, previousClose: prevDailyBar.c, high, low };
}
