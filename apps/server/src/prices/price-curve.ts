const YEAR_SECONDS = 365 * 24 * 60 * 60;

// Waves from a few seconds to a few years long. Longer waves move the price more.
const WAVES = Array.from({ length: 16 }, (_, index) => {
  const seconds = 3 ** (index + 1);
  return { seconds, size: Math.max(0.15 * Math.sqrt(seconds / YEAR_SECONDS), 0.0002) };
});

// A different number for each stock, so their prices don't move together.
export function seedFrom(symbol: string) {
  return [...symbol].reduce((seed, char) => seed * 31 + char.charCodeAt(0), 0);
}

// The same time always gives the same value, so charts and live prices agree even after a restart.
export function curveAt(seed: number, timeMs: number) {
  return WAVES.reduce(
    (total, { seconds, size }, index) =>
      total + size * Math.sin(timeMs / 1000 / seconds + seed * (index + 1)),
    0,
  );
}
