import { COMPANIES, MAX_SUBSCRIBED_SYMBOLS } from '@mini-trading/shared';
import { expect, test } from 'vitest';
import { MAX_LIVE_STOCKS } from '../alpaca/trade-stream';
import { SYMBOLS } from './catalog';

test('every stock has company info, and all company info has a stock', () => {
  expect(Object.keys(COMPANIES).sort()).toEqual([...SYMBOLS].sort());
});

test('there are few enough stocks to get live prices for all of them', () => {
  expect(SYMBOLS.length).toBeLessThanOrEqual(MAX_LIVE_STOCKS);
  expect(SYMBOLS.length).toBeLessThanOrEqual(MAX_SUBSCRIBED_SYMBOLS);
});
