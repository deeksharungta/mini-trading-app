import type { Direction } from '@mini-trading/shared/client';

export const DIRECTION_COLORS: Record<Direction, string> = {
  up: 'text-gain',
  down: 'text-loss',
  flat: 'text-muted',
};
