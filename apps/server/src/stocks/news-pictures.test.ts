import { afterEach, expect, test, vi } from 'vitest';
import { addPictures } from './news-pictures';

const pictureTag = (url: string) => `<head><meta property="og:image" content="${url}"></head>`;
const PAGES: Record<string, string> = {
  'https://a.test/plain': '<head></head>',
  'https://a.test/picture': pictureTag('https://a.test/1.jpg?w=5&amp;h=3'),
  'https://a.test/unsafe': pictureTag('javascript:alert(1)'),
  'https://b.test/1': pictureTag('https://b.test/site.png'),
  'https://b.test/2': pictureTag('https://b.test/site.png'),
  'https://c.test/1': pictureTag('https://c.test/Logo.png'),
};
const newsAt = (...urls: string[]) =>
  urls.map((url, id) => ({ id, url, headline: 'Hello', source: 'a.test', time: 1 }));

function websitesAnswer() {
  const fakeFetch = vi.fn(async (url: string) =>
    PAGES[url] ? new Response(PAGES[url]) : Response.error(),
  );
  vi.stubGlobal('fetch', fakeFetch);
  return fakeFetch;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

test("finds each article's picture, and shows those first", async () => {
  websitesAnswer();
  const news = newsAt('https://a.test/plain', 'https://a.test/broken', 'https://a.test/picture');
  const found = await addPictures(news);
  expect(found.map(({ id }) => id)).toEqual([2, 0, 1]);
  expect(found[0]!.image).toBe('https://a.test/1.jpg?w=5&h=3');
});

test("leaves out unsafe pictures and a website's own logo", async () => {
  websitesAnswer();
  const news = newsAt(
    'https://a.test/unsafe',
    'https://b.test/1',
    'https://b.test/2',
    'https://c.test/1',
  );
  expect((await addPictures(news)).map(({ image }) => image)).toEqual(Array(4).fill(undefined));
});

test('never opens an address next to the server', async () => {
  const fakeFetch = websitesAnswer();
  const urls = ['http://localhost:4000/', 'https://127.0.0.1/', 'https://db.internal:80/'];
  await addPictures(newsAt(...urls));
  expect(fakeFetch).not.toHaveBeenCalled();
});
