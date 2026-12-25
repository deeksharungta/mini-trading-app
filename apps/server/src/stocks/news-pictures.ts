import { webAddressSchema, type NewsItem } from '@mini-trading/shared';
import { isPicture, readPageHead } from '../public-page';
import { readable } from '../readable';
import { remember } from '../remember';
import { savePicture } from './picture-store';

const MAX_ITEMS = 8;
// With this many pictures, news without one is left out.
const ENOUGH = 4;
const PAGES_AT_ONCE = 40;
const MAX_PAGES = 120;
// Pictures of a website itself. The Manila Times also sends one that says "No image available".
const NOT_NEWS = /logo|default|\/og-|fb\.png|manilatimes/i;
const DAY_MS = 24 * 60 * 60_000;

// Websites name a picture for apps to show next to their links.
async function findPicture(url: string) {
  const page = await readPageHead(url);
  // The limits keep a broken page from taking long to search.
  const tags = page.match(/<meta\s[^<>]{1,2000}>/g) ?? [];
  const tag = tags.find((text) => /["']og:image["']/.test(text));
  const written = tag?.match(/content=["']([^"']+)/)?.[1];
  const address = webAddressSchema.safeParse(written && readable(written)).data;
  const picture = address && smaller(address);
  return picture && (await isPicture(picture)) ? picture : undefined;
}

// PR Newswire sends pictures of up to 6 MB, unless it is asked for a width.
function smaller(address: string) {
  if (!address.startsWith('https://mmx.prnewswire.com/')) return address;
  const picture = new URL(address);
  picture.searchParams.delete('p');
  picture.searchParams.set('w', '600');
  return picture.href;
}

const rememberedPicture = remember(findPicture, DAY_MS);

export async function addPictures(news: NewsItem[]): Promise<NewsItem[]> {
  const pictures: (string | undefined)[] = [];
  let found: NewsItem[] = [];
  while (found.length < MAX_ITEMS && pictures.length < Math.min(news.length, MAX_PAGES)) {
    const next = news.slice(pictures.length, pictures.length + PAGES_AT_ONCE);
    const more = next.map(({ url }) => rememberedPicture(url).catch(() => undefined));
    pictures.push(...(await Promise.all(more)));
    found = withPictures(news, pictures);
  }
  const small = await Promise.all(found.slice(0, MAX_ITEMS).map(withSmallPicture));
  const shown = small.filter(({ image }) => image);
  const others = news.filter(({ id }) => !shown.some((item) => item.id === id));
  // Each group stays newest first.
  return [...shown, ...others.slice(0, Math.max(0, ENOUGH - shown.length))];
}

function withPictures(news: NewsItem[], pictures: (string | undefined)[]) {
  return pictures.flatMap((image, index) => {
    // The same picture on several articles belongs to the website, not to the news.
    const isShared = pictures.filter((picture) => picture === image).length > 1;
    return image && !isShared && !NOT_NEWS.test(image) ? [{ ...news[index]!, image }] : [];
  });
}

async function withSmallPicture(item: NewsItem): Promise<NewsItem> {
  const image = item.image && (await savePicture(item.image).catch(() => undefined));
  return { ...item, image };
}
