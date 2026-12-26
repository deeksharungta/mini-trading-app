import companies from './companies.json';

export interface Company {
  symbol: string;
  name: string;
  exchange: string;
  // Where simulated prices start when there has never been a real one.
  startPrice: number;
  industry: string;
  headquarters: string;
  founded: string;
  // Written by us, because other services own the text of theirs.
  description: string;
  // Products, nicknames and what the company does. All lowercase.
  searchWords: string[];
}

// The list shows the stocks in this order.
export const COMPANIES: Company[] = companies;

export const SYMBOLS = COMPANIES.map(({ symbol }) => symbol);

export const findCompany = (symbol: string) =>
  COMPANIES.find((company) => company.symbol === symbol);
