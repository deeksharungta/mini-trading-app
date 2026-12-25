import type { Stock } from '../../stocks';

// Other words people search for: products, nicknames and what a company does. All lowercase.
const SEARCH_TAGS: Partial<Record<string, string[]>> = {
  AAPL: ['iphone', 'ipad', 'mac', 'airpods', 'ios'],
  MSFT: ['windows', 'xbox', 'azure', 'office', 'linkedin', 'github', 'copilot'],
  NVDA: ['geforce', 'gpu', 'chips', 'ai chips'],
  AMZN: ['aws', 'alexa', 'prime', 'kindle', 'twitch', 'shopping'],
  GOOGL: ['google', 'youtube', 'android', 'gmail', 'chrome', 'gemini', 'waymo'],
  META: ['facebook', 'fb', 'instagram', 'whatsapp', 'messenger', 'threads'],
  TSLA: ['electric cars', 'ev', 'cars', 'model 3', 'model y'],
  NFLX: ['streaming', 'movies', 'shows'],
  AMD: ['advanced micro devices', 'ryzen', 'radeon', 'gpu', 'chips'],
  INTC: ['chips', 'processors', 'xeon'],
  COST: ['wholesale', 'kirkland', 'supermarket', 'shopping'],
  PEP: ['lays', 'doritos', 'gatorade', 'mountain dew', 'drinks', 'snacks'],
  JPM: ['jp morgan', 'bank'],
  V: ['cards', 'credit card', 'payments'],
  KO: ['coke', 'coca cola', 'sprite', 'fanta', 'drinks'],
  DIS: ['marvel', 'pixar', 'star wars', 'espn', 'hulu', 'streaming', 'movies'],
  NKE: ['jordan', 'converse', 'shoes', 'sneakers'],
  MCD: ['mcdonalds', 'big mac', 'burgers', 'fast food'],
  BA: ['planes', 'aircraft', '737'],
  UBER: ['taxi', 'rides', 'food delivery'],
};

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
