import type { Stock } from '../../stocks';
import { SEARCH_TAGS } from './search-tags';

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
  // One letter would match a tag of almost every stock.
  if (text.length > 1 && SEARCH_TAGS[symbol]?.some((tag) => tag.startsWith(text))) return 3;
}
