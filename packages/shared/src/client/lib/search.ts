import { findCompany } from '../../companies';
import type { Stock } from '../../stocks';

export function searchStocks(stocks: Stock[], query: string) {
  const text = query.trim().toLowerCase();
  if (!text) return stocks;
  const matches = stocks.map((stock) => ({ stock, rank: rankMatch(stock, text) }));
  return [1, 2, 3].flatMap((rank) =>
    matches.filter((match) => match.rank === rank).map(({ stock }) => stock),
  );
}

// 1 is the best match. Undefined means no match.
function rankMatch({ name, symbol }: Stock, text: string) {
  const fields = [name.toLowerCase(), symbol.toLowerCase()];
  if (fields.some((field) => field.startsWith(text))) return 1;
  if (fields.some((field) => field.includes(text))) return 2;
  // One letter would match a word of almost every stock.
  const words = text.length > 1 ? findCompany(symbol)?.searchWords : undefined;
  if (words?.some((word) => word.startsWith(text))) return 3;
}
