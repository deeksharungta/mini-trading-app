import type { Quote } from '@mini-trading/shared';
import { z } from 'zod';
import { isToday } from '../prices/market-day';

const price = z.number().positive();
const barSchema = z.object({ t: z.coerce.date(), h: price, l: price, c: price });

export const clockSchema = z.object({ is_open: z.boolean() });

export const snapshotSchema = z.object({
  latestTrade: z.object({ p: price }),
  dailyBar: barSchema,
  prevDailyBar: barSchema,
});
type Snapshot = z.infer<typeof snapshotSchema>;
// Each stock is checked on its own, so one bad answer can't hide the others.
export const snapshotsSchema = z.record(z.string(), z.unknown());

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

export const barsSchema = z.object({
  bars: z.record(z.string(), z.array(barSchema.extend({ o: price }))),
  next_page_token: z.string().nullable(),
});

export const allTradesSchema = z.object({
  bars: z.record(
    z.string(),
    z.array(z.object({ t: z.coerce.date(), c: z.number().positive(), v: z.number() })),
  ),
});

export const streamMessageSchema = z.discriminatedUnion('T', [
  z.object({ T: z.literal('success'), msg: z.string() }),
  z.object({ T: z.literal('subscription') }),
  z.object({ T: z.literal('t'), S: z.string(), p: price }),
  z.object({ T: z.literal('error'), code: z.number() }),
]);
