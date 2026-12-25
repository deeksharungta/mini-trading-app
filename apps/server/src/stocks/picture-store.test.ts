import sharp from 'sharp';
import { beforeEach, expect, test, vi } from 'vitest';
import { buildServer } from '../server';
import { savePicture } from './picture-store';

const { readPicture } = vi.hoisted(() => ({ readPicture: vi.fn() }));
vi.mock('../public-page', () => ({ readPicture }));

const pictureOf = (width: number, height: number) =>
  sharp({ create: { width, height, channels: 4, background: 'transparent' } })
    .png()
    .toBuffer();

beforeEach(() => {
  readPicture.mockReset();
});

test('sends a small, solid copy of a large picture, and reads the original once', async () => {
  readPicture.mockResolvedValue(await pictureOf(2000, 1500));
  const path = await savePicture('https://news.test/1.png');
  expect(await savePicture('https://news.test/1.png')).toBe(path);
  expect(readPicture).toHaveBeenCalledOnce();

  const response = await buildServer().inject(path);
  expect(response.headers['content-type']).toBe('image/webp');
  expect(response.headers['cache-control']).toContain('max-age=86400');
  const { width, height, format, hasAlpha } = await sharp(response.rawPayload).metadata();
  expect({ width, height, format, hasAlpha }).toEqual({
    width: 640,
    height: 360,
    format: 'webp',
    hasAlpha: false,
  });
});

test('refuses an SVG and a file that is not a picture', async () => {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"></svg>';
  for (const file of [svg, '<html></html>']) {
    readPicture.mockResolvedValue(Buffer.from(file));
    await expect(savePicture('https://news.test/bad')).rejects.toThrow();
  }
});

test('forgets the picture that was unused for longest', async () => {
  readPicture.mockResolvedValue(await pictureOf(2, 2));
  const first = await savePicture('https://news.test/first');
  const second = await savePicture('https://news.test/second');
  for (let i = 0; i < 398; i++) await savePicture(`https://news.test/${i}`);
  await savePicture('https://news.test/first');
  await savePicture('https://news.test/last');

  const server = buildServer();
  expect((await server.inject(first)).statusCode).toBe(200);
  expect((await server.inject(second)).statusCode).toBe(404);
});
