import type { Stock } from '../../stocks';

export function searchStocks(stocks: Stock[], query: string) {
  const text = query.trim().toLowerCase();
  const fields = ({ name, symbol }: Stock) => [name.toLowerCase(), symbol.toLowerCase()];
  const matches = stocks.filter((stock) => fields(stock).some((field) => field.includes(text)));
  const startsWithText = (stock: Stock) => fields(stock).some((field) => field.startsWith(text));
  return [...matches.filter(startsWithText), ...matches.filter((stock) => !startsWithText(stock))];
}
