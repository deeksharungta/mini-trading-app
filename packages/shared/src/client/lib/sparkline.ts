const MAX_POINTS = 40;

// An SVG path for the small chart in a stock row. Always keeps the newest price.
export function sparklinePath(prices: number[], width: number, height: number) {
  const step = Math.ceil(prices.length / MAX_POINTS);
  const shown = prices.filter((_, index) => (prices.length - 1 - index) % step === 0);
  const low = Math.min(...shown);
  const range = Math.max(...shown) - low || 1;
  return shown
    .map((price, index) => {
      const x = (index / (shown.length - 1)) * width;
      const y = (1 - (price - low) / range) * height;
      return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join('');
}
