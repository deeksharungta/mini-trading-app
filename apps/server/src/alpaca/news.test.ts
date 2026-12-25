import { expect, test, vi } from 'vitest';
import { loadNews, newsSymbols } from './news';

const article = {
  id: 1,
  headline: 'Apple&#39;s sales &amp; profits rise',
  created_at: '2026-12-24T10:00:00Z',
  url: 'https://www.news.test/1',
};
const idsOf = async (symbol: string, news: object[]) =>
  (await loadNews(symbol, async () => ({ news }))).map(({ id }) => id);

test('makes a headline readable and names the website', async () => {
  expect(await loadNews('AAPL', async () => ({ news: [article] }))).toEqual([
    {
      id: 1,
      headline: "Apple's sales & profits rise",
      source: 'news.test',
      url: 'https://www.news.test/1',
      time: Date.UTC(2026, 11, 24, 10),
    },
  ]);
});

test('leaves out only the news without a safe link', async () => {
  const links = [null, 'javascript:alert(1)', 'https://not a link'];
  const unsafe = links.map((url) => ({ ...article, id: 2, url }));
  expect(await idsOf('AAPL', [...unsafe, article])).toEqual([1]);
});

test('leaves out news about another company', async () => {
  const headline = 'Polenergia signs an energy agreement';
  expect(await idsOf('PEP', [{ ...article, headline }])).toEqual([]);
  expect(await idsOf('INTC', [{ ...article, headline: 'An intelligence report' }])).toEqual([]);
});

test('finds news about Google under both of its names', async () => {
  expect(newsSymbols('AAPL')).toBe('AAPL');
  expect(newsSymbols('GOOGL')).toBe('GOOGL,GOOG');
  const headlines = ['Google opens an office', 'Alphabet reports its results'];
  const news = headlines.map((headline, id) => ({ ...article, id, headline }));
  expect(await idsOf('GOOGL', news)).toEqual([0, 1]);
});

test('looks through four pages of news at most', async () => {
  const loadPage = vi.fn(async (_token?: string) => ({ news: [article], next_page_token: 'next' }));
  expect(await loadNews('AAPL', loadPage)).toHaveLength(4);
  expect(loadPage.mock.calls).toEqual([[undefined], ['next'], ['next'], ['next']]);

  loadPage.mockResolvedValue({ news: [article], next_page_token: '' });
  expect(await loadNews('AAPL', loadPage)).toHaveLength(1);
});
