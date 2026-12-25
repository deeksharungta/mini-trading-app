// Both apps use these. The mobile app runs them on the UI thread, which needs the 'worklet' lines.
export interface Timing {
  duration: number;
  easing: (share: number) => number;
}

function gentle(share: number) {
  'worklet';
  return (1 - Math.cos(share * Math.PI)) / 2;
}

function quickMiddle(share: number) {
  'worklet';
  return share < 0.5 ? 4 * share ** 3 : 1 - 4 * (1 - share) ** 3;
}

// Faster than this, 1D to 5Y looks like a jump.
export const ZOOM: Timing = { duration: 900, easing: gentle };
export const MORPH: Timing = { duration: 450, easing: quickMiddle };
