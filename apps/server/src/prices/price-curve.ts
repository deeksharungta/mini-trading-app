const YEAR_SECONDS = 365 * 24 * 60 * 60;
const YEARLY_GROWTH = 0.08;
const YEARLY_SWING = 0.3;
const SMALLEST_SWING = 0.0003;
const LAYER_SECONDS = Array.from({ length: 14 }, (_, layer) => 2 * 4 ** layer);

function hash(seed: number, step: number) {
  let value = Math.imul(seed ^ step, 0x9e3779b1);
  value = Math.imul(value ^ (value >>> 16), 0x85ebca6b);
  value = Math.imul(value ^ (value >>> 13), 0xc2b2ae35);
  return ((value ^ (value >>> 16)) >>> 0) / 2 ** 31 - 1;
}

export function seedFrom(text: string) {
  return [...text].reduce(
    (seed, char) => Math.imul(seed ^ char.charCodeAt(0), 16777619),
    2166136261,
  );
}

function smoothNoise(seed: number, position: number) {
  const step = Math.floor(position);
  const progress = position - step;
  const eased = progress * progress * (3 - 2 * progress);
  const from = hash(seed, step);
  return from + (hash(seed, step + 1) - from) * eased;
}

// The same time always gives the same value, so charts and live prices agree even after a restart.
export function curveAt(seed: number, timeMs: number) {
  const seconds = timeMs / 1000;
  const swing = LAYER_SECONDS.reduce((total, layerSeconds, layer) => {
    const size = Math.max(YEARLY_SWING * Math.sqrt(layerSeconds / YEAR_SECONDS), SMALLEST_SWING);
    return total + size * smoothNoise(Math.imul(seed + layer, 0x01000193), seconds / layerSeconds);
  }, 0);
  return swing + (YEARLY_GROWTH * seconds) / YEAR_SECONDS;
}
