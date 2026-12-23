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

export const historyPointSchema = z.object({
  time: z.number().int(),
  price: z.number().positive(),
});
export type HistoryPoint = z.infer<typeof historyPointSchema>;

export const historyResponseSchema = z.object({
  source: priceSourceNameSchema,
  symbol: z.string(),
  period: periodSchema,
  points: z.array(historyPointSchema),
});
export type HistoryResponse = z.infer<typeof historyResponseSchema>;
