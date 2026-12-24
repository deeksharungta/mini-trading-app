import type { Loader } from './loaders';

const COUNT = 100;
const STEPS = Array.from({ length: COUNT }, (_, index) => index / (COUNT - 1));
const BARS = Array.from({ length: 20 }, (_, index) => (index + 0.5) / 20);

// A made-up price line, only for this demo. Drawn on a 320 × 140 grid.
export const priceAt = (x: number) =>
  95 - 50 * x + 12 * Math.sin(x * 9) + 6 * Math.sin(x * 31) + 3 * Math.sin(x * 67);

function loadingPoint(loader: Loader, x: number, seconds: number) {
  if (loader === 'squiggle') {
    return { x: 124 + x * 72, y: 70 + 5 * Math.sin(x * 6 * Math.PI - seconds * 7) };
  }
  if (loader === 'beat') {
    const beat = ((seconds * 0.7) % 1.3) - 0.15;
    return { x: x * 300, y: 70 - 26 * Math.exp(-(((x - beat) / 0.05) ** 2)) };
  }
  if (loader === 'dots') return { x: x * 320, y: 70 - 12 * Math.sin(x * 9 - seconds * 5) };
  if (loader === 'tide') {
    const level = 80 - 30 * Math.sin(seconds * 1.8);
    return { x: x * 320, y: level - 6 * Math.sin(x * 12 - seconds * 4) };
  }
  if (loader === 'ticker') {
    const moved = x + seconds * 0.35;
    const y = 70 + 14 * Math.sin(moved * 9) + 7 * Math.sin(moved * 23) + 4 * Math.sin(moved * 51);
    return { x: x * 300, y };
  }
  return { x: x * 320, y: priceAt(x) };
}

// `amount` goes from 0, the loading shape, to 1, the finished chart.
export function shapeAt(loader: Loader, seconds: number, amount: number) {
  const points = STEPS.map((step) => {
    const from = loadingPoint(loader, step, seconds);
    const x = from.x + (step * 320 - from.x) * amount;
    const y = from.y + (priceAt(step) - from.y) * amount;
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  });
  return `M${points.join('L')}`;
}

export function barsAt(seconds: number, amount: number) {
  return BARS.map((x) => {
    const top = 85 - 35 * Math.sin(x * 8 - seconds * 4);
    const target = priceAt(x);
    const from = 125 + (target - 125) * amount;
    const to = top + (target - top) * amount;
    return `M${x * 320} ${from.toFixed(1)}V${to.toFixed(1)}`;
  }).join('');
}

// Where the dot or the scan line is, from 0 to 1.
export function markerAt(loader: Loader, seconds: number) {
  if (loader === 'travel') return 0.5 - 0.5 * Math.cos(seconds * 2);
  if (loader === 'scan') return (seconds * 0.6) % 1;
  return 300 / 320;
}
