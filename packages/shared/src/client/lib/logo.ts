export const LOGO_SERVER = 'https://api.elbstream.com';

export const logoUrl = (symbol: string) =>
  `${LOGO_SERVER}/logos/symbol/${symbol}?format=png&size=200`;
