import { expect, test } from 'vitest';
import { newsFrom, newsSymbols } from './news';

const article = {
  id: 1,
  headline: 'Apple&#39;s sales &amp; profits rise',
  created_at: '2026-12-24T10:00:00Z',
  url: 'https://www.news.test/1',
};
const idsOf = (symbol: string, news: object[]) => newsFrom(symbol, { news }).map(({ id }) => id);

test('makes a headline readable and names the website', () => {
  expect(newsFrom('AAPL', { news: [article] })).toEqual([
    {
      id: 1,
      headline: "Apple's sales & profits rise",
      source: 'news.test',
      url: 'https://www.news.test/1',
      time: Date.UTC(2026, 11, 24, 10),
    },
  ]);
});

test('leaves out only the news without a safe link', () => {
  const links = [null, 'javascript:alert(1)', 'https://not a link'];
  const unsafe = links.map((url) => ({ ...article, id: 2, url }));
  expect(idsOf('AAPL', [...unsafe, article])).toEqual([1]);
});

test('leaves out news about another company', () => {
  const headline = 'Polenergia signs an energy agreement';
  expect(idsOf('PEP', [{ ...article, headline }])).toEqual([]);
  expect(idsOf('INTC', [{ ...article, headline: 'An intelligence report' }])).toEqual([]);
});

test('finds news about Google under both of its names', () => {
  expect(newsSymbols('AAPL')).toBe('AAPL');
  expect(newsSymbols('GOOGL')).toBe('GOOGL,GOOG');
  const headlines = ['Google opens an office', 'Alphabet reports its results'];
  const news = headlines.map((headline, id) => ({ ...article, id, headline }));
  expect(idsOf('GOOGL', news)).toEqual([0, 1]);
});
