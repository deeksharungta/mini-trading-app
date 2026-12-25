import type { DetailsResponse, Stock } from '@mini-trading/shared';
import { AppProvider, useStockFacts } from '@mini-trading/shared/client';
import { renderToString } from 'react-dom/server';
import { expect, test } from 'vitest';

const APPLE: Stock = {
  symbol: 'AAPL',
  name: 'Apple',
  exchange: 'Nasdaq',
  price: 230,
  previousClose: 228,
  high: 231,
  low: 227,
};
const EMPTY_STORAGE = { getItem: async () => null, setItem: async () => {} };

function NumberLabels({ details }: { details?: DetailsResponse }) {
  return useStockFacts(APPLE, details)
    .numbers.map(({ label }) => label)
    .join();
}

const serverPage = (details?: DetailsResponse) =>
  renderToString(
    <AppProvider serverUrl="" storage={EMPTY_STORAGE}>
      <NumberLabels details={details} />
    </AppProvider>,
  );

test("the website's server doesn't add one visit's details to the next page", () => {
  expect(serverPage({ symbol: 'AAPL', volume: 1_000_000 })).toContain('Volume');
  expect(serverPage()).not.toContain('Volume');
});
