import { z } from 'zod';
import { priceSourceNameSchema, quoteSchema } from './stocks';

export const MAX_SUBSCRIBED_SYMBOLS = 50;

export const clientMessageSchema = z.strictObject({
  type: z.literal('subscribe'),
  symbols: z.array(z.string()).max(MAX_SUBSCRIBED_SYMBOLS),
});
export type ClientMessage = z.infer<typeof clientMessageSchema>;

export const serverMessageSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('prices'),
    source: priceSourceNameSchema,
    quotes: z.array(quoteSchema),
  }),
  z.object({ type: z.literal('error'), message: z.string() }),
]);
export type ServerMessage = z.infer<typeof serverMessageSchema>;
