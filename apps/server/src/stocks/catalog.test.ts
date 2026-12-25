import { DESCRIPTIONS } from '@mini-trading/shared';
import { expect, test } from 'vitest';
import { CATALOG } from './catalog';

test('every stock has a description', () => {
  expect(CATALOG.filter(({ symbol }) => !DESCRIPTIONS[symbol])).toEqual([]);
});
