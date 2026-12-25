import type { RequestOptions } from 'node:https';
import { PassThrough, Readable } from 'node:stream';
import { beforeEach, expect, test, vi } from 'vitest';
import { isPicture, readPageHead, readPicture } from './public-page';

const ADDRESSES: Record<string, string> = {
  'news.test': '93.184.216.34',
  'news6.test': '2606:2800:21f::1',
  'db.internal': '10.0.0.5',
  'db6.internal': 'fd12::5',
  'mapped.test': '::ffff:127.0.0.1',
  localhost: '127.0.0.1',
};
const { answer } = vi.hoisted(() => ({ answer: vi.fn() }));

vi.mock('node:dns', () => ({
  lookup: (name: string, _: object, callback: (error: null, addresses: object[]) => void) =>
    callback(null, [{ address: ADDRESSES[name], family: 4 }]),
}));
// Looks up the name before it answers, as a real connection does.
vi.mock('node:https', () => ({
  get: (url: URL, { lookup }: RequestOptions, onAnswer: (response: object) => void) => {
    const request = new PassThrough();
    setImmediate(() =>
      lookup!(url.hostname, {}, (error) => {
        if (error) request.emit('error', error);
        else onAnswer(answer(url.href));
      }),
    );
    return request;
  },
}));

const pageOf = (text: string, type = 'text/html') =>
  Object.assign(Readable.from([text]), { statusCode: 200, headers: { 'content-type': type } });
const redirectTo = (location: string) =>
  Object.assign(Readable.from([]), { statusCode: 302, headers: { location } });

beforeEach(() => {
  answer.mockReset();
});

test.each(['https://news.test/1', 'https://news6.test/1'])('reads %s', async (url) => {
  answer.mockReturnValue(pageOf('<head></head>'));
  expect(await readPageHead(url)).toBe('<head></head>');
});

test('follows a redirect to another public page', async () => {
  answer.mockReturnValueOnce(redirectTo('/2')).mockReturnValueOnce(pageOf('two'));
  expect(await readPageHead('https://news.test/1')).toBe('two');
  expect(answer).toHaveBeenLastCalledWith('https://news.test/2');
});

test.each([
  'http://news.test/',
  'https://news.test:8443/',
  'https://localhost/',
  'https://db.internal/',
  'https://db6.internal/',
  'https://mapped.test/',
  'https://169.254.169.254/',
  'https://[::1]/',
])('never opens %s, not even after a redirect', async (url) => {
  await expect(readPageHead(url)).rejects.toThrow();
  expect(answer).not.toHaveBeenCalled();
  answer.mockReturnValueOnce(redirectTo(url));
  await expect(readPageHead('https://news.test/')).rejects.toThrow();
  expect(answer).toHaveBeenCalledOnce();
});

test('gives up on endless redirects and endless pages', async () => {
  answer.mockImplementation(() => redirectTo('/again'));
  await expect(readPageHead('https://news.test/')).rejects.toThrow();
  answer.mockImplementation(() => pageOf('x'.repeat(900_000)));
  expect(await readPageHead('https://news.test/')).toHaveLength(200_000);
});

test('knows a picture from a page', async () => {
  answer.mockReturnValueOnce(pageOf('', 'image/png')).mockReturnValueOnce(pageOf(''));
  expect(await isPicture('https://news.test/1.png')).toBe(true);
  expect(await isPicture('https://news.test/1.png')).toBe(false);
});

test('reads a picture, unless it is too large', async () => {
  const pictureOf = (size: number) =>
    Object.assign(Readable.from([Buffer.alloc(size)]), { statusCode: 200, headers: {} });
  answer.mockReturnValueOnce(pictureOf(5)).mockReturnValueOnce(pictureOf(10_000_001));
  expect(await readPicture('https://news.test/1.png')).toHaveLength(5);
  await expect(readPicture('https://news.test/1.png')).rejects.toThrow('too large');
});
