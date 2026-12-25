import { z } from 'zod';

const metricsSchema = z.object({
  marketCap: z.number().optional(),
  peRatio: z.number().optional(),
  dividendYield: z.number().optional(),
});
export type Metrics = z.infer<typeof metricsSchema>;

// The volume, beta and metrics are missing when the server can't get them.
export const detailsResponseSchema = z.object({
  symbol: z.string(),
  volume: z.number().optional(),
  beta: z.number().optional(),
  metrics: metricsSchema.optional(),
});
export type DetailsResponse = z.infer<typeof detailsResponseSchema>;
