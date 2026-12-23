import { expect, test } from 'vitest';
import { sparklinePath } from './sparkline';

test('runs left to right, with the highest price at the top', () => {
  expect(sparklinePath([10, 20, 15], 60, 20)).toBe('M0.0 20.0L30.0 0.0L60.0 10.0');
});

test('a price that never changed is a flat line', () => {
  expect(sparklinePath([10, 10], 60, 20)).toBe('M0.0 20.0L60.0 20.0');
});

test('a long history is thinned out but still ends at the newest price', () => {
  const prices = [...Array(288).fill(10), 20];
  const path = sparklinePath(prices, 60, 20);
  expect(path.split('L').length).toBeLessThanOrEqual(40);
  expect(path.endsWith('L60.0 0.0')).toBe(true);
});
