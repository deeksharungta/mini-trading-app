import { expect, test } from 'vitest';
import { COMPANIES, SYMBOLS } from './companies';

test('each stock is listed once, with all of its details', () => {
  expect(new Set(SYMBOLS).size).toBe(SYMBOLS.length);
  for (const company of COMPANIES) {
    expect(Object.values(company).every(Boolean), company.symbol).toBe(true);
  }
});

test('search words are lowercase, because searches are too', () => {
  const words = COMPANIES.flatMap(({ searchWords }) => searchWords);
  expect(words).toEqual(words.map((word) => word.trim().toLowerCase()));
});
