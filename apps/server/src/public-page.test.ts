import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { readPageHead } from './public-page';

const ADDRESSES: Record<string, string> = {
  'news.test': '93.184.216.34',
  'news6.test': '2606:2800:21f::1',
  'db.internal': '10.0.0.5',
  'db6.internal': 'fd12::5',
  'mapped.test': '::ffff:127.0.0.1',
  localhost: '127.0.0.1',
  '169.254.169.254': '169.254.169.254',
};
vi.mock('node:dns/promises', () => ({
  lookup: async (name: string) => [{ address: ADDRESSES[name] }],
}));

const fakeFetch = vi.fn();
const redirectTo = (location: string) => new Response(null, { status: 302, headers: { location } });

beforeEach(() => {
  vi.stubGlobal('fetch', fakeFetch);
});

afterEach(() => {
  fakeFetch.mockReset();
  vi.unstubAllGlobals();
});

test.each(['https://news.test/1', 'https://news6.test/1'])('reads %s', async (url) => {
  fakeFetch.mockResolvedValue(new Response('<head></head>'));
  expect(await readPageHead(url)).toBe('<head></head>');
});

test('follows a redirect to another public page', async () => {
  fakeFetch.mockResolvedValueOnce(redirectTo('/2')).mockResolvedValueOnce(new Response('two'));
  expect(await readPageHead('https://news.test/1')).toBe('two');
});

test.each([
  'http://news.test/',
  'https://news.test:8443/',
  'https://localhost/',
  'https://db.internal/',
  'https://db6.internal/',
  'https://mapped.test/',
  'https://169.254.169.254/',
])('never opens %s, not even after a redirect', async (url) => {
  expect(await readPageHead(url)).toBe('');
  expect(fakeFetch).not.toHaveBeenCalled();
  fakeFetch.mockResolvedValueOnce(redirectTo(url));
  expect(await readPageHead('https://news.test/')).toBe('');
  expect(fakeFetch).toHaveBeenCalledOnce();
});

test('gives up on endless redirects and endless pages', async () => {
  fakeFetch.mockImplementation(async () => redirectTo('/again'));
  expect(await readPageHead('https://news.test/')).toBe('');
  fakeFetch.mockImplementation(async () => new Response('x'.repeat(900_000)));
  expect(await readPageHead('https://news.test/')).toHaveLength(200_000);
});
