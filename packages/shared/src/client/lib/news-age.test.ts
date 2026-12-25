import { expect, test } from 'vitest';
import { newsAge } from './news-age';

const NOW = Date.UTC(2026, 11, 25, 12);
const MINUTE = 60_000;

test.each([
  [0, 'Just now'],
  [59 * MINUTE, '59 min ago'],
  [60 * MINUTE, '1 h ago'],
  [23 * 60 * MINUTE, '23 h ago'],
  [3 * 24 * 60 * MINUTE, '22 Dec'],
])('news from %i ms ago says "%s"', (age, text) => {
  expect(newsAge(NOW - age, NOW)).toBe(text);
});
