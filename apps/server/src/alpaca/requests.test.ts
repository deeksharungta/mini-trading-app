import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { AlpacaRequests } from './requests';

const TODAY = '2026-12-23T05:00:00Z';
const YESTERDAY = '2026-12-22T05:00:00Z';
const bar = (t: string, close: number) => ({
  t,
  o: close - 1,
  h: close + 5,
  l: close - 5,
  c: close,
});
const day = { dailyBar: bar(TODAY, 231), prevDailyBar: bar(YESTERDAY, 230) };
const alpaca = new AlpacaRequests({ id: 'my-id', secret: 'my-secret' });

function alpacaAnswers(...answers: Response[]) {
  const fakeFetch = vi.fn(async (_url: string, _options: RequestInit) => answers.shift()!);
  vi.stubGlobal('fetch', fakeFetch);
  return fakeFetch;
}

beforeEach(() => {
  vi.useFakeTimers({ now: Date.UTC(2026, 11, 23, 15) });
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

test('says if the market is open, and keeps the key out of the address', async () => {
  const fakeFetch = alpacaAnswers(Response.json({ is_open: true }));
  expect(await alpaca.isMarketOpen()).toBe(true);
  const [url, options] = fakeFetch.mock.calls[0]!;
  expect(options.headers).toEqual({
    'APCA-API-KEY-ID': 'my-id',
    'APCA-API-SECRET-KEY': 'my-secret',
  });
  expect(url).not.toContain('my-');
});

test("takes the previous close from yesterday, even before today's first trade", async () => {
  const latestTrade = { p: 232 };
  const AAPL = { ...day, latestTrade };
  const MSFT = { latestTrade, dailyBar: bar(YESTERDAY, 230), prevDailyBar: bar(YESTERDAY, 220) };
  const fakeFetch = alpacaAnswers(Response.json({ AAPL, MSFT }));
  expect(await alpaca.getQuotes(['AAPL', 'MSFT'])).toEqual([
    { symbol: 'AAPL', price: 232, previousClose: 230, high: 236, low: 226 },
    { symbol: 'MSFT', price: 232, previousClose: 230, high: 232, low: 232 },
  ]);
  expect(fakeFetch.mock.calls[0]![0]).toContain('feed=iex');
});

test("stretches the day's high and low to a newer trade", async () => {
  alpacaAnswers(
    Response.json({
      AAPL: { ...day, latestTrade: { p: 240 } },
      MSFT: { ...day, latestTrade: { p: 220 } },
    }),
  );
  expect(await alpaca.getQuotes(['AAPL', 'MSFT'])).toMatchObject([
    { high: 240, low: 226 },
    { high: 236, low: 220 },
  ]);
});

test('leaves out a stock without a usable price', async () => {
  const AAPL = { ...day, latestTrade: { p: 232 } };
  alpacaAnswers(Response.json({ AAPL, MSFT: { ...AAPL, prevDailyBar: null } }));
  expect(await alpaca.getQuotes(['AAPL', 'MSFT', 'NVDA'])).toMatchObject([{ symbol: 'AAPL' }]);
});

test('joins every page of history', async () => {
  const fakeFetch = alpacaAnswers(
    Response.json({ bars: { AAPL: [bar(YESTERDAY, 230)] }, next_page_token: 'page-2' }),
    Response.json({
      bars: { AAPL: [bar(TODAY, 231)], MSFT: [bar(TODAY, 440)] },
      next_page_token: null,
    }),
  );
  expect(await alpaca.getHistories(['AAPL', 'MSFT'], '1Y')).toEqual({
    AAPL: [
      { time: Date.parse(YESTERDAY), price: 230, open: 229, high: 235, low: 225 },
      { time: Date.parse(TODAY), price: 231, open: 230, high: 236, low: 226 },
    ],
    MSFT: [{ time: Date.parse(TODAY), price: 440, open: 439, high: 445, low: 435 }],
  });
  const [firstUrl, secondUrl] = fakeFetch.mock.calls.map(([url]) => url);
  expect(Object.fromEntries(new URL(firstUrl!).searchParams)).toMatchObject({
    feed: 'iex',
    timeframe: '1Day',
    start: '2025-12-23T15:00:00.000Z',
    adjustment: 'split',
  });
  expect(secondUrl).toContain('page_token=page-2');
});

test('leaves out trades before and after market hours', async () => {
  // New York is five hours behind in winter and four in summer.
  const times = [
    '2026-12-23T14:25Z',
    '2026-12-23T14:30Z',
    '2026-12-23T20:55Z',
    '2026-12-23T21:00Z',
  ];
  const summer = ['2026-07-23T13:25Z', '2026-07-23T13:30Z'];
  alpacaAnswers(
    Response.json({
      bars: { AAPL: [...summer, ...times].map((time) => bar(time, 230)) },
      next_page_token: null,
    }),
  );
  const { AAPL } = await alpaca.getHistories(['AAPL'], '1D');
  expect(AAPL!.map(({ time }) => time)).toEqual(
    [summer[1]!, times[1]!, times[2]!].map((time) => Date.parse(time)),
  );
});

test("asks for one stock's news from the last month", async () => {
  const fakeFetch = alpacaAnswers(Response.json({ news: [] }));
  expect(await alpaca.getNews('AAPL')).toEqual([]);
  expect(Object.fromEntries(new URL(fakeFetch.mock.calls[0]![0]).searchParams)).toMatchObject({
    symbols: 'AAPL',
    start: '2026-11-23T15:00:00.000Z',
  });
});

test("takes the latest day's volume, from every exchange", async () => {
  const days = [100, 300, 50].map((v) => ({ t: TODAY, c: 1, v }));
  const fakeFetch = alpacaAnswers(Response.json({ bars: { AAPL: days } }));
  expect(await alpaca.getVolume('AAPL')).toBe(50);
  // The free plan refuses anything newer than 15 minutes from every exchange.
  expect(Object.fromEntries(new URL(fakeFetch.mock.calls[0]![0]).searchParams)).toMatchObject({
    feed: 'sip',
    end: '2026-12-23T14:44:00.000Z',
  });
});

test('fails on an error, no prices at all or a broken chart', async () => {
  alpacaAnswers(
    new Response('no', { status: 401 }),
    Response.json({}),
    Response.json({ bars: { AAPL: [bar(TODAY, 0)] }, next_page_token: null }),
  );
  await expect(alpaca.isMarketOpen()).rejects.toThrow('Alpaca answered with 401');
  await expect(alpaca.getQuotes(['AAPL'])).rejects.toThrow('Alpaca sent no prices');
  await expect(alpaca.getHistories(['AAPL'], '1D')).rejects.toThrow();
});
