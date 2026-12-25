import { webAddressSchema, type NewsItem } from '@mini-trading/shared';
import { readable } from '../readable';
import { remember } from '../remember';

const MAX_ITEMS = 8;
const TIMEOUT_MS = 3_000;
const MAX_LENGTH = 300_000;
const DAY_MS = 24 * 60 * 60_000;

// A public website's name ends in letters, so a link can't lead to a machine next to the server.
const isPublic = (url: string) => /^https:\/\/[\w.-]+\.[a-z]{2,}(\/|$)/i.test(url);

// Websites name a picture for apps to show next to their links.
async function findPicture(url: string) {
  if (!isPublic(url)) return undefined;
  const response = await fetch(url, {
    headers: { Accept: 'text/html', 'User-Agent': 'Mozilla/5.0 (compatible; LinkPreview/1.0)' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok || !response.body) return undefined;
  let page = '';
  for await (const part of response.body.pipeThrough(new TextDecoderStream())) {
    page += part;
    if (page.includes('</head>') || page.length > MAX_LENGTH) break;
  }
  const tag = page.match(/<meta[^>]+["']og:image["'][^>]*>/)?.[0];
  const picture = tag?.match(/content=["']([^"']+)/)?.[1];
  return webAddressSchema.safeParse(picture && readable(picture)).data;
}

const rememberedPicture = remember(findPicture, DAY_MS);

export async function addPictures(news: NewsItem[]): Promise<NewsItem[]> {
  const pictures = await Promise.all(
    news.map(({ url }) => rememberedPicture(url).catch(() => undefined)),
  );
  const items = news.map((item, index) => {
    const image = pictures[index];
    // The same picture on several articles belongs to the website, not to the news.
    const isShared = pictures.filter((picture) => picture === image).length > 1;
    const isLogo = isShared || /logo|default/i.test(image ?? '');
    return { ...item, image: isLogo ? undefined : image };
  });
  // Each group stays newest first.
  const withImage = items.filter(({ image }) => image);
  const withoutImage = items.filter(({ image }) => !image);
  return [...withImage, ...withoutImage].slice(0, MAX_ITEMS);
}
