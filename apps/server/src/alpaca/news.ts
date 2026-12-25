import type { NewsItem } from '@mini-trading/shared';
import { webAddressSchema } from '@mini-trading/shared';
import { z } from 'zod';

const MAX_ITEMS = 8;

const newsSchema = z.object({
  news: z.array(
    z.object({
      id: z.number(),
      headline: z.string(),
      created_at: z.coerce.date(),
      url: z.string().nullish(),
      images: z.array(z.object({ size: z.string(), url: z.string() })),
    }),
  ),
});

const SYMBOLS: Record<string, string> = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>' };

// Alpaca's headlines are written for web pages, so an apostrophe arrives as &#39;.
const readable = (text: string) =>
  text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&(\w+);/g, (written, name) => SYMBOLS[name] ?? written);

const webAddress = (url?: string | null) => webAddressSchema.safeParse(url).data;

export function newsFrom(answer: unknown): NewsItem[] {
  const items = newsSchema.parse(answer).news.flatMap((item) => {
    const url = webAddress(item.url);
    const headline = readable(item.headline).trim();
    if (!url || !URL.canParse(url) || !headline) return [];
    const image = webAddress(item.images.find(({ size }) => size === 'small')?.url);
    // Alpaca names the feed, but people want to know which website a link opens.
    const source = new URL(url).hostname.replace(/^www\./, '');
    return [{ id: item.id, headline, source, url, image, time: item.created_at.getTime() }];
  });
  // Each group stays newest first.
  const withImage = items.filter(({ image }) => image);
  const withoutImage = items.filter(({ image }) => !image);
  return [...withImage, ...withoutImage].slice(0, MAX_ITEMS);
}
