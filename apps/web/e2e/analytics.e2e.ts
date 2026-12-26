import { expect, test } from '@playwright/test';
import { gunzipSync } from 'node:zlib';

test('sends what people use and what breaks, and saves nothing about them', async ({ page }) => {
  let sent = '';
  await page.route('**/pulse/**', async (route) => {
    const body = route.request().postDataBuffer();
    if (body) sent += body[0] === 0x1f ? gunzipSync(body) : body;
    await route.fulfill({ json: {} });
  });
  // PostHog ignores automated browsers, so the other tests send nothing.
  await page.addInitScript(() => {
    for (const sign of ['webdriver', 'userAgentData']) {
      Object.defineProperty(Navigator.prototype, sign, { get: () => undefined });
    }
  });

  await page.goto('/');
  await page.getByRole('button', { name: 'Apple in watchlist' }).click();
  await page.getByRole('searchbox').fill('microso');
  await page.getByRole('link', { name: 'Microsoft' }).click();
  await expect(page.getByRole('heading', { name: 'Microsoft' })).toBeVisible();
  await page.evaluate(() => {
    setTimeout(() => {
      throw new Error('Test crash');
    });
  });

  for (const part of [
    'watchlist:stock_add',
    'stock:open',
    '"from":"search"',
    '/stock/MSFT',
    'Test crash',
  ]) {
    await expect.poll(() => sent).toContain(part);
  }
  expect(sent).not.toContain('"microso"');
  expect(await page.context().cookies()).toEqual([]);
  expect(await page.evaluate(() => Object.keys(localStorage).join())).not.toContain('ph_');
});
