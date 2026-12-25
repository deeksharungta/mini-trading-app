import { z } from 'zod';

// These become links, so nothing but a web address may pass.
export const webAddressSchema = z.string().regex(/^https?:\/\//);

const newsItemSchema = z.object({
  id: z.number(),
  headline: z.string().min(1),
  source: z.string(),
  url: webAddressSchema,
  image: webAddressSchema.optional(),
  time: z.number().int(),
});
export type NewsItem = z.infer<typeof newsItemSchema>;

const metricsSchema = z.object({
  marketCap: z.number().optional(),
  peRatio: z.number().optional(),
  earningsPerShare: z.number().optional(),
  dividendYield: z.number().optional(),
});
export type Metrics = z.infer<typeof metricsSchema>;

const volumeSchema = z.object({ latest: z.number(), average: z.number() });
export type Volume = z.infer<typeof volumeSchema>;

// The volume, beta and metrics are missing when the server can't get them.
export const detailsResponseSchema = z.object({
  symbol: z.string(),
  news: z.array(newsItemSchema),
  volume: volumeSchema.optional(),
  beta: z.number().optional(),
  metrics: metricsSchema.optional(),
});
export type DetailsResponse = z.infer<typeof detailsResponseSchema>;
