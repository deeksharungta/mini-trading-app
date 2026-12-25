import { COMPANIES } from '@mini-trading/shared';
import { expect, test } from 'vitest';
import { CATALOG } from './catalog';

test('every stock has company info', () => {
  expect(CATALOG.filter(({ symbol }) => !COMPANIES[symbol])).toEqual([]);
});
