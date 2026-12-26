import { SYMBOLS } from '@mini-trading/shared';
import { expect, test } from '@playwright/test';

const crashes: string[] = [];

test.beforeEach(({ page }) => {
  crashes.length = 0;
  page.on('console', (message) => {
    if (message.text().includes('TypeError')) crashes.push(message.text());
  });
});

test.afterEach(() => expect(crashes).toEqual([]));

test('the list shows every stock and their prices move', async ({ page }) => {
  await page.goto('/');
  const rows = page.getByRole('region', { name: 'Stocks' }).getByRole('listitem');
  await expect(rows).toHaveCount(SYMBOLS.length);

  const prices = rows.getByText(/^\$[\d,.]+$/);
  const before = await prices.allTextContents();
  expect(before).toHaveLength(SYMBOLS.length);
  await expect.poll(() => prices.allTextContents()).not.toEqual(before);
});

test('a stock opens, and its chart changes period', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Microsoft' }).click();
  await expect(page).toHaveURL('/stock/MSFT');
  await expect(page.getByRole('heading', { name: 'Microsoft' })).toBeVisible();

  await page.getByRole('button', { name: '5Y' }).click();
  const chart = page.getByRole('img', { name: 'Microsoft chart, past 5 years' });
  await expect(chart).toContainText(/[A-Z][a-z]{2} 20\d\d/);
});

test('a stock opens from the list without waiting for the server', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Microsoft' })).toBeVisible();
  // Only pages asked for ahead of time get an answer.
  await page.route('**/stock/MSFT*', (route) =>
    route.request().headers()['next-router-prefetch'] ? route.continue() : undefined,
  );
  await page.getByRole('link', { name: 'Microsoft' }).click();
  await expect(page.getByRole('heading', { name: 'Microsoft' })).toBeVisible();
});

test('the list shows grey rows until its stocks arrive', async ({ browser, baseURL }) => {
  // Without JavaScript, the page stays as it first arrives.
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto(baseURL!);
  await expect(page.getByRole('status', { name: 'Loading stocks' })).toBeVisible();
});

test('a chart switches to candles, which show their prices, and back', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Microsoft' }).click();
  await expect(page.getByRole('heading', { name: 'Microsoft' })).toBeVisible();
  await page.getByRole('button', { name: 'Show candlestick chart' }).click();
  const chart = page.getByRole('img', { name: 'Microsoft chart, today' });
  await expect(async () => {
    await page.mouse.move(0, 0);
    await chart.hover();
    await expect(chart).toContainText(/Open\$[\d.]+High\$[\d.]+Low\$[\d.]+Close\$[\d.]+/, {
      timeout: 1000,
    });
  }).toPass();

  await page.getByRole('button', { name: 'Show line chart' }).click();
  await expect(page.getByRole('button', { name: 'Show candlestick chart' })).toBeVisible();
  await expect(chart).not.toContainText('Open');
});

test('a description opens in full, and scrolls into view', async ({ page }) => {
  await page.goto('/stock/MSFT');
  const description = page.getByRole('paragraph').filter({ hasText: /^Microsoft develops/ });
  await expect(description).toContainText('… Read more', { useInnerText: true });
  await expect(description).not.toContainText('OpenAI', { useInnerText: true });

  const button = page.getByRole('button', { name: 'Read more' });
  await button.evaluate((element) => element.scrollIntoView({ block: 'end' }));
  await button.click();
  await expect(description).toContainText('OpenAI. Read less', { useInnerText: true });
  await expect(page.getByRole('button', { name: 'Read less' })).toBeInViewport();
});

test('a description is closed again when its stock is opened again', async ({ page }) => {
  await page.goto('/stock/MSFT');
  await page.getByRole('button', { name: 'Read more' }).click();
  await expect(page.getByRole('button', { name: 'Read less' })).toBeVisible();

  await page.getByRole('link', { name: 'Sarwa Trade' }).click();
  await expect(page).toHaveURL('/');
  await page.getByRole('link', { name: 'Microsoft' }).click();
  await expect(page.getByRole('button', { name: 'Read more' })).toBeVisible();
});

test('the list shows after leaving a stock before it is ready', async ({ page }) => {
  await page.goto('/stock/MSFT');
  await page.getByRole('link', { name: 'Sarwa Trade' }).click();
  await expect(page.getByRole('link', { name: 'Microsoft' })).toBeVisible();
});

test('a starred stock is still in the watchlist after a refresh', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Microsoft in watchlist' }).click();
  await page.reload();

  await page.getByRole('button', { name: 'Watchlist 1' }).click();
  const rows = page.getByRole('region', { name: 'Stocks' }).getByRole('listitem');
  await expect(rows).toHaveCount(1);
  await expect(rows).toContainText('Microsoft');
});

test('the page arrives with its stock and prices already in it', async ({ request }) => {
  const html = await (await request.get('/stock/MSFT')).text();
  expect(html).toContain('<title>Microsoft (MSFT) price and chart · Sarwa Trade</title>');
  expect(html).toMatch(/<h1[^>]*>Microsoft<\/h1>/);
  expect(html.match(/>\$[\d,]+\.\d\d</g)?.length).toBeGreaterThan(20);
});

test('a stock on a small screen ends right after its last section', async ({ page }) => {
  await page.setViewportSize({ width: 412, height: 862 });
  await page.goto('/');
  await page.getByRole('link', { name: 'Microsoft' }).click();
  await expect(page.getByRole('heading', { name: 'Performance' })).toBeVisible();

  await page.mouse.move(200, 500);
  const emptySpace = () =>
    page.evaluate(() => document.documentElement.scrollHeight - document.body.offsetHeight);
  await expect.poll(emptySpace).toBe(0);
});
