const YEAR_SECONDS = 365 * 24 * 60 * 60;
// A year-long wave moves a price by up to 6%.
const YEARLY_MOVE = 0.06;
// The shortest waves would be too small to change a price by a cent, so they get this size instead.
const SMALLEST_MOVE = 0.0002;

// Waves from 20 seconds to 9 years long. Size grows with the square root of length, like real price moves.
const WAVES = Array.from({ length: 16 }, (_, index) => {
  const seconds = 20 * 3 ** index;
  return {
    seconds,
    size: Math.max(YEARLY_MOVE * Math.sqrt(seconds / YEAR_SECONDS), SMALLEST_MOVE),
  };
});

// A different number for each stock, so their prices don't move together.
export function seedFrom(symbol: string) {
  return [...symbol].reduce((seed, char) => seed * 31 + char.charCodeAt(0), 0);
}

// The same time always gives the same value, so charts and live prices agree even after a restart.
export function curveAt(seed: number, timeMs: number) {
  return WAVES.reduce(
    (total, { seconds, size }, index) =>
      total + size * Math.sin((2 * Math.PI * timeMs) / 1000 / seconds + seed * (index + 1)),
    0,
  );
}
