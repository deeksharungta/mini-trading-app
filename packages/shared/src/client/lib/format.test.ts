import { expect, test } from 'vitest';
import {
  changeBetween,
  formatAmount,
  formatPercent,
  formatPrice,
  markChangedDigits,
  priceFlash,
} from './format';

test('prices have a comma for thousands and two decimals', () => {
  expect(formatPrice(1234.5)).toBe('$1,234.50');
});

test('a rise shows a plus sign', () => {
  const change = changeBetween(200, 210);
  expect(change.direction).toBe('up');
  expect(formatAmount(change.amount)).toBe('+$10.00');
  expect(formatPercent(change.percent)).toBe('5.00%');
});

test('a fall shows a minus sign on the amount only', () => {
  const change = changeBetween(200, 190);
  expect(change.direction).toBe('down');
  expect(formatAmount(change.amount)).toBe('−$10.00');
  expect(formatPercent(change.percent)).toBe('5.00%');
});

test('a change that rounds to 0.00% has no direction', () => {
  expect(changeBetween(1000, 1000.01).direction).toBe('flat');
});

test('a small change keeps its sign, and no change has none', () => {
  expect(formatAmount(0.04)).toBe('+$0.04');
  expect(formatAmount(-0.04)).toBe('−$0.04');
  expect(formatAmount(-0.001)).toBe('$0.00');
});

test('marks only the digits that changed', () => {
  const flashes = (before: number, after: number) =>
    markChangedDigits(before, after).map(({ flash }) => flash);
  const same = Array<undefined>(6).fill(undefined);
  expect(flashes(138.95, 138.97)).toEqual([...same, 'gain']);
  expect(flashes(138.95, 138.92)).toEqual([...same, 'loss']);
  expect(flashes(138.95, 138.95)).toEqual([...same, undefined]);
});

test('a price flashes in the direction it moved, but only when the shown price changes', () => {
  expect(priceFlash(138.95, 138.97)).toBe('gain');
  expect(priceFlash(138.95, 138.92)).toBe('loss');
  expect(priceFlash(138.951, 138.953)).toBeUndefined();
});
