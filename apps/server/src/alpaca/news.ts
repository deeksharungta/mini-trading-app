import { webAddressSchema, type NewsItem } from '@mini-trading/shared';
import { z } from 'zod';
import { readable } from '../readable';
import { findStock } from '../stocks/catalog';

// Far more than the apps show, because many articles have no picture.
const MAX_PAGES = 4;

const newsSchema = z.object({
  news: z.array(
    z.object({
      id: z.number(),
      headline: z.string(),
      created_at: z.coerce.date(),
      url: z.string().nullish(),
    }),
  ),
  next_page_token: z.string().nullish(),
});

// Google has two kinds of shares, and its news uses either name.
const SECOND_NAMES: Partial<Record<string, { symbol: string; name: string }>> = {
  GOOGL: { symbol: 'GOOG', name: 'Google' },
};

export const newsSymbols = (symbol: string) =>
  [symbol, SECOND_NAMES[symbol]?.symbol].filter(Boolean).join();

// Alpaca mixes up companies that share a symbol on different exchanges, so the name must be there.
function isAbout(symbol: string, headline: string) {
  const names = [findStock(symbol)?.name, SECOND_NAMES[symbol]?.name];
  return names.some((name) => {
    const firstWord = name?.split(/[ ']/)[0];
    return firstWord && new RegExp(`\\b${firstWord}\\b`, 'i').test(headline);
  });
}

export async function loadNews(symbol: string, loadPage: (token?: string) => Promise<unknown>) {
  const items: NewsItem[] = [];
  let token: string | undefined;
  for (let page = 0; page < MAX_PAGES; page++) {
    const answer = newsSchema.parse(await loadPage(token));
    items.push(...newsFrom(symbol, answer));
    if (!answer.next_page_token) break;
    token = answer.next_page_token;
  }
  return items;
}

function newsFrom(symbol: string, { news }: z.infer<typeof newsSchema>): NewsItem[] {
  return news.flatMap((item) => {
    const url = webAddressSchema.safeParse(item.url).data;
    const headline = readable(item.headline).trim();
    if (!url || !URL.canParse(url) || !isAbout(symbol, headline)) return [];
    // Alpaca names the feed, but people want to know which website a link opens.
    const source = new URL(url).hostname.replace(/^www\./, '');
    return [{ id: item.id, headline, source, url, time: item.created_at.getTime() }];
  });
}
