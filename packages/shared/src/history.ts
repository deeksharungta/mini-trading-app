import { z } from 'zod';
import { priceSourceNameSchema } from './stocks';

export const periodSchema = z.enum(['1D', '1W', '1M', '1Y', '5Y']);
export type Period = z.infer<typeof periodSchema>;
export const PERIODS = periodSchema.options;
export const PERIOD_DAYS: Record<Period, number> = {
  '1D': 1,
  '1W': 7,
  '1M': 30,
  '1Y': 365,
  '5Y': 5 * 365,
};

const price = z.number().positive();
// The price is the last one of its step. The other three are for candles.
const historyPointSchema = z.object({
  time: z.number().int(),
  price,
  open: price,
  high: price,
  low: price,
});
export type HistoryPoint = z.infer<typeof historyPointSchema>;
export type PricePoint = Pick<HistoryPoint, 'time' | 'price'>;

export const historyResponseSchema = z.object({
  source: priceSourceNameSchema,
  symbol: z.string(),
  period: periodSchema,
  points: z.array(historyPointSchema),
});
export type HistoryResponse = z.infer<typeof historyResponseSchema>;

export const historiesResponseSchema = z.object({
  source: priceSourceNameSchema,
  period: periodSchema,
  histories: z.record(z.string(), z.array(historyPointSchema)),
});
export type HistoriesResponse = z.infer<typeof historiesResponseSchema>;
