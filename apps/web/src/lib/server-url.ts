import { DEFAULT_SERVER_PORT } from '@mini-trading/shared';

export const SERVER_URL =
  process.env.NEXT_PUBLIC_SERVER_URL ?? `http://localhost:${DEFAULT_SERVER_PORT}`;
