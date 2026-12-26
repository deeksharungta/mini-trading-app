import { DEFAULT_SERVER_PORT } from '@mini-trading/shared';
import type { Direction } from '@mini-trading/shared/client';

const DOMAIN = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = DOMAIN ? `https://${DOMAIN}` : 'http://localhost:3000';
export const SERVER_URL =
  process.env.NEXT_PUBLIC_SERVER_URL ?? `http://localhost:${DEFAULT_SERVER_PORT}`;

// Our own address in front of PostHog, because ad blockers often block theirs.
export const POSTHOG_PATH = '/pulse';

export const DEFAULT_SYMBOL = 'AAPL';
export const stockPath = (symbol: string) => `/stock/${symbol}`;

export const DIRECTION_COLORS: Record<Direction, string> = {
  up: 'text-gain',
  down: 'text-loss',
  flat: 'text-muted',
};
