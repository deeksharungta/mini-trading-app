import { expect, test, vi } from 'vitest';
import { addPictures } from './news-pictures';

const pictureTag = (url: string) => `<head><meta property="og:image" content="${url}"></head>`;
const PAGES: Record<string, string> = {
  'https://a.test/plain': '<head></head>',
  'https://a.test/picture': pictureTag('https://a.test/1.jpg?w=5&amp;h=3'),
  'https://a.test/short': pictureTag('/short.jpg'),
  'https://a.test/large': pictureTag('https://mmx.prnewswire.com/1.jpg?id=5&amp;p=facebook'),
  'https://a.test/unsafe': pictureTag('javascript:alert(1)'),
  'https://a.test/lost': pictureTag('https://a.test/broken.jpg'),
  'https://a.test/damaged': pictureTag('https://a.test/damaged.jpg'),
  'https://b.test/1': pictureTag('https://b.test/site.png'),
  'https://b.test/2': pictureTag('https://b.test/site.png'),
  'https://c.test/1': pictureTag('https://c.test/Logo.png'),
  'https://c.test/2': pictureTag('https://c.test/og-5.png'),
};
const good = Array.from({ length: 10 }, (_, index) => `https://d.test/${index}`);
for (const url of good) PAGES[url] = pictureTag(`${url}.jpg`);
vi.mock('./picture-store', () => ({
  savePicture: async (address: string) => {
    if (address.includes('damaged')) throw new Error('Not a picture');
    return `/small?of=${address}`;
  },
}));
vi.mock('../public-page', () => ({
  isPicture: async (url: string) => !url.includes('broken'),
  readPageHead: async (url: string) => {
    if (!PAGES[url]) throw new Error('No answer');
    return PAGES[url];
  },
}));

const newsAt = (...urls: string[]) =>
  urls.map((url, id) => ({ id, url, headline: 'Hello', source: 'a.test', time: 1 }));

test("finds each article's picture, and shows those first", async () => {
  const news = newsAt('https://a.test/plain', 'https://a.test/broken', 'https://a.test/picture');
  const found = await addPictures(news);
  expect(found.map(({ id }) => id)).toEqual([2, 0, 1]);
  expect(found[0]!.image).toBe('/small?of=https://a.test/1.jpg?w=5&h=3');
});

test('asks PR Newswire for a small picture', async () => {
  const [item] = await addPictures(newsAt('https://a.test/large'));
  expect(item!.image).toBe('/small?of=https://mmx.prnewswire.com/1.jpg?id=5&w=600');
});

test("leaves out unsafe and broken pictures, and a website's own logo", async () => {
  const news = newsAt(
    'https://a.test/unsafe',
    'https://a.test/lost',
    'https://a.test/damaged',
    'https://b.test/1',
    'https://b.test/2',
    'https://c.test/1',
    'https://c.test/2',
  );
  expect((await addPictures(news)).map(({ image }) => image)).toEqual(Array(4).fill(undefined));
});

test('leaves out news without a picture when there is enough with one', async () => {
  const news = newsAt('https://a.test/plain', ...good.slice(0, 4));
  expect((await addPictures(news)).map(({ id }) => id)).toEqual([1, 2, 3, 4]);
});

test('looks at older news until there are eight pictures', async () => {
  const plain = Array<string>(45).fill('https://a.test/plain');
  const found = await addPictures(newsAt(...plain, ...good));
  expect(found.map(({ url }) => url)).toEqual(good.slice(0, 8));
});

test('finds a picture whose address leaves out the website', async () => {
  const [item] = await addPictures(newsAt('https://a.test/short'));
  expect(item!.image).toBe('/small?of=https://a.test/short.jpg');
});

test('adds saved news only when there are too few pictures, newest first', async () => {
  const saved = newsAt(...good.slice(4, 8)).map((item) => ({ ...item, id: -1 - item.id, time: 2 }));
  const idsFor = async (urls: string[]) =>
    (await addPictures(newsAt(...urls), saved)).map(({ id }) => id);
  expect(await idsFor(good.slice(0, 4))).toEqual([0, 1, 2, 3]);
  expect(await idsFor(['https://a.test/plain', good[0]!])).toEqual([-1, -2, -3, -4, 1]);
});
