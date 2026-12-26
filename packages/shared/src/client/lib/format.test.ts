import { expect, test } from 'vitest';
import {
  changeBetween,
  formatAmount,
  formatLarge,
  formatNumber,
  formatPercent,
  formatPrice,
  priceFlash,
  splitText,
} from './format';

test('prices have a comma for thousands and two decimals', () => {
  expect(formatPrice(1234.5)).toBe('$1,234.50');
  expect(formatPrice(1234567)).toBe('$1,234,567.00');
  expect(formatPrice(461.21)).toBe('$461.21');
});

test('prices under a dollar show four decimals, and so do their changes', () => {
  expect(formatPrice(0.0042)).toBe('$0.0042');
  expect(formatPrice(0)).toBe('$0.00');
  expect(formatPrice(1)).toBe('$1.00');
  expect(formatAmount(0.0001, 0.0042)).toBe('+$0.0001');
  expect(formatPercent(0.5)).toBe('0.50%');
});

test('numbers on the chart have no dollar sign', () => {
  expect(formatNumber(1234.5)).toBe('1,234.50');
});

test('large numbers are shortened', () => {
  const numbers = [5.02e12, 1e9, 999_990_000, 1500, 999];
  expect(numbers.map(formatLarge)).toEqual(['5.02T', '1.00B', '999.99M', '1.50K', '999']);
});

test('a rise shows a plus sign', () => {
  const change = changeBetween(200, 210);
  expect(change.direction).toBe('up');
  expect(formatAmount(change.amount, 200)).toBe('+$10.00');
  expect(formatPercent(change.percent)).toBe('5.00%');
});

test('a fall shows a minus sign on the amount only', () => {
  const change = changeBetween(200, 190);
  expect(change.direction).toBe('down');
  expect(formatAmount(change.amount, 200)).toBe('−$10.00');
  expect(formatPercent(change.percent)).toBe('5.00%');
});

test('a change that rounds to 0.00% has no direction', () => {
  expect(changeBetween(1000, 1000.01).direction).toBe('flat');
});

test('a small change keeps its sign, and no change has none', () => {
  expect(formatAmount(0.04, 200)).toBe('+$0.04');
  expect(formatAmount(-0.04, 200)).toBe('−$0.04');
  expect(formatAmount(-0.001, 200)).toBe('$0.00');
});

test('a price flashes in the direction it moved, but only when the shown price changes', () => {
  expect(priceFlash(138.95, 138.97)).toBe('gain');
  expect(priceFlash(138.95, 138.92)).toBe('loss');
  expect(priceFlash(138.951, 138.953)).toBeUndefined();
});

test('a long text is cut after a whole word and loses nothing, and a short one is left alone', () => {
  const text = `${'word '.repeat(28)}Windows, tablets and phones`;
  const { start, rest } = splitText(text, 150);
  expect(start).toMatch(/Windows$/);
  expect(start + rest).toBe(text);
  expect(splitText('A bank.')).toEqual({ start: 'A bank.', rest: '' });
});
