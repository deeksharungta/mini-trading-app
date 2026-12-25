import { expect, test, vi } from 'vitest';
import { betaFrom } from './beta';
import { AlpacaRequests } from './requests';

const MARKET_CHANGES = Array.from({ length: 30 }, (_, month) => (month % 3 ? 0.02 : -0.03));

function pricesAfter(changes: number[]) {
  let price = 100;
  const closes = [price, ...changes.map((change) => (price *= 1 + change))];
  return closes.map((c, month) => ({ t: new Date(Date.UTC(2024, month, 1)), c }));
}

const market = pricesAfter(MARKET_CHANGES);

test('says how much more a stock moves than the market', () => {
  const twice = pricesAfter(MARKET_CHANGES.map((change) => change * 2 + 0.01));
  const opposite = pricesAfter(MARKET_CHANGES.map((change) => -change));
  expect(betaFrom(market, market)).toBeCloseTo(1);
  expect(betaFrom(twice, market)).toBeCloseTo(2);
  expect(betaFrom(opposite, market)).toBeCloseTo(-1);
});

test('says nothing about a stock with under two years of prices', () => {
  expect(betaFrom(market.slice(0, 24), market)).toBeUndefined();
  expect(betaFrom(market.slice(0, 25), market)).toBeCloseTo(1);
});

test('leaves out this month, because it is not over yet', async () => {
  const barsOf = (lastClose: number) =>
    [...market.slice(0, 30), { ...market[30]!, c: lastClose }].map((bar) => ({ ...bar, v: 1 }));
  const bars = { AAPL: barsOf(900), SPY: barsOf(1) };
  const fakeFetch = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ bars }));
  const alpaca = new AlpacaRequests({ id: 'my-id', secret: 'my-secret' });
  expect(await alpaca.getBeta('AAPL')).toBeCloseTo(1);
  expect(fakeFetch.mock.calls[0]![0]).toContain('symbols=AAPL%2CSPY');
  fakeFetch.mockRestore();
});
