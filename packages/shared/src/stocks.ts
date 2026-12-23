import { z } from 'zod';

export const priceSourceNameSchema = z.enum(['live', 'simulated']);
export type PriceSourceName = z.infer<typeof priceSourceNameSchema>;

export const quoteSchema = z.object({
  symbol: z.string(),
  price: z.number().positive(),
  previousClose: z.number().positive(),
  high: z.number().positive(),
  low: z.number().positive(),
});
export type Quote = z.infer<typeof quoteSchema>;

export const stockSchema = quoteSchema.extend({
  name: z.string(),
  exchange: z.string(),
});
export type Stock = z.infer<typeof stockSchema>;

export const stocksResponseSchema = z.object({
  source: priceSourceNameSchema,
  stocks: z.array(stockSchema),
});
export type StocksResponse = z.infer<typeof stocksResponseSchema>;
