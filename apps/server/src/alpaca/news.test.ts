import { expect, test } from 'vitest';
import { newsFrom } from './news';

const article = {
  id: 1,
  headline: 'Apple&#39;s sales &amp; profits rise',
  created_at: '2026-12-24T10:00:00Z',
  url: 'https://www.news.test/1',
  images: [
    { size: 'large', url: 'https://news.test/large.jpg' },
    { size: 'thumb', url: 'https://news.test/thumb.jpg' },
  ],
};

test('makes a headline readable, names the website and picks the small picture', () => {
  expect(newsFrom({ news: [article] })).toEqual([
    {
      id: 1,
      headline: "Apple's sales & profits rise",
      source: 'news.test',
      url: 'https://www.news.test/1',
      image: 'https://news.test/thumb.jpg',
      time: Date.UTC(2026, 11, 24, 10),
    },
  ]);
});

test('leaves out news without a safe link, and pictures without one', () => {
  const news = [
    { ...article, url: null },
    { ...article, url: 'javascript:alert(1)' },
    { ...article, images: [{ size: 'thumb', url: 'data:text/html,x' }] },
  ];
  expect(newsFrom({ news })).toMatchObject([{ url: article.url, image: undefined }]);
});

test('shows five at most', () => {
  expect(newsFrom({ news: Array(9).fill(article) })).toHaveLength(5);
});

test('a broken link hides only its own article', () => {
  const broken = { ...article, id: 2, url: 'https://not a link' };
  expect(newsFrom({ news: [broken, article] }).map(({ id }) => id)).toEqual([1]);
});
