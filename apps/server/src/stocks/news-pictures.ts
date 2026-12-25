import { webAddressSchema, type NewsItem } from '@mini-trading/shared';
import { readPageHead } from '../public-page';
import { readable } from '../readable';
import { remember } from '../remember';

const MAX_ITEMS = 8;
const DAY_MS = 24 * 60 * 60_000;

// Websites name a picture for apps to show next to their links.
async function findPicture(url: string) {
  const page = await readPageHead(url);
  // The limits keep a broken page from taking long to search.
  const tags = page.match(/<meta\s[^<>]{1,2000}>/g) ?? [];
  const tag = tags.find((text) => /["']og:image["']/.test(text));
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
