import { PERIODS } from '@mini-trading/shared';
import { expect, test } from 'vitest';
import { periodTimes } from './periods';

test.each(PERIODS)(
  '%s has enough points for its shape, but not so many that it looks thick',
  (period) => {
    const { length } = periodTimes(period, Date.now());
    expect(length).toBeGreaterThan(250);
    expect(length).toBeLessThan(400);
  },
);
