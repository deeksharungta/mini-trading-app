import { expect, test } from 'vitest';
import type { Stock } from '../../stocks';
import { searchStocks } from './search';

const quote = { exchange: 'Nasdaq', price: 1, previousClose: 1, high: 1, low: 1 };
const stocks: Stock[] = [
  { ...quote, symbol: 'NVDA', name: 'NVIDIA' },
  { ...quote, symbol: 'PEP', name: 'PepsiCo' },
  { ...quote, symbol: 'COST', name: 'Costco' },
  { ...quote, symbol: 'KO', name: 'Coca-Cola' },
  { ...quote, symbol: 'GOOGL', name: 'Alphabet' },
  { ...quote, symbol: 'AMD', name: 'AMD' },
  { ...quote, symbol: 'JPM', name: 'JPMorgan Chase' },
];

const search = (query: string) => searchStocks(stocks, query).map((stock) => stock.name);

test('finds a stock by symbol, in any case', () => {
  expect(search(' nvda ')).toEqual(['NVIDIA']);
});

test('names that start with the text come first', () => {
  expect(search('co')).toEqual(['Costco', 'Coca-Cola', 'PepsiCo']);
});

test('an empty search returns every stock in order', () => {
  expect(search('')).toEqual(stocks.map((stock) => stock.name));
});

test('returns nothing when no stock matches', () => {
  expect(search('zzz')).toEqual([]);
});

test('finds a stock by what people call it', () => {
  expect(search('Google')).toEqual(['Alphabet']);
  expect(search('chips')).toEqual(['NVIDIA', 'AMD']);
});

test('names come before other words, and one letter only searches names', () => {
  expect(search('ch')).toEqual(['JPMorgan Chase', 'NVIDIA', 'Alphabet', 'AMD']);
  expect(search('y')).toEqual([]);
});
