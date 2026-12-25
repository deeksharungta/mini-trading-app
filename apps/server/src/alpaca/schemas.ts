import { z } from 'zod';

const price = z.number().positive();
const barSchema = z.object({ t: z.coerce.date(), h: price, l: price, c: price });

export const clockSchema = z.object({ is_open: z.boolean() });

const snapshotSchema = z.object({
  latestTrade: z.object({ p: price }),
  dailyBar: barSchema,
  prevDailyBar: barSchema,
});
export type Snapshot = z.infer<typeof snapshotSchema>;
export const snapshotsSchema = z.record(z.string(), snapshotSchema);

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
