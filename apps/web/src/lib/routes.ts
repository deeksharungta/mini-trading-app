const DOMAIN = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = DOMAIN ? `https://${DOMAIN}` : 'http://localhost:3000';
export const DEFAULT_SYMBOL = 'AAPL';

export const stockPath = (symbol: string) => `/stock/${symbol}`;
