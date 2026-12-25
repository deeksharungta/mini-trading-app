import { webAddressSchema, type NewsItem } from '@mini-trading/shared';
import { isPicture, readPageHead } from '../public-page';
import { readable } from '../readable';
import { remember } from '../remember';
import { savePicture } from './picture-store';

const MAX_ITEMS = 8;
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
  const pictures = await Promise.all(
    news.map(({ url }) => rememberedPicture(url).catch(() => undefined)),
  );
  const items = news.map((item, index) => {
    const image = pictures[index];
    // The same picture on several articles belongs to the website, not to the news.
    const isShared = pictures.filter((picture) => picture === image).length > 1;
    const isLogo = isShared || NOT_NEWS.test(image ?? '');
    return { ...item, image: isLogo ? undefined : image };
  });
  // Each group stays newest first.
  const withImage = items.filter(({ image }) => image);
  const withoutImage = items.filter(({ image }) => !image);
  const shown = [...withImage, ...withoutImage].slice(0, MAX_ITEMS);
  return Promise.all(shown.map(withSmallPicture));
}

async function withSmallPicture(item: NewsItem): Promise<NewsItem> {
  const image = item.image && (await savePicture(item.image).catch(() => undefined));
  return { ...item, image };
}
