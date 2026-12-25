import { useWatched } from '@mini-trading/shared/client';
import type { MouseEvent } from 'react';
import { isMotionReduced } from '@/lib/is-motion-reduced';

const FLIGHT = { duration: 550, fill: 'forwards' } as const;
const SMALLEST = 0.4;

export function useStarPress(symbol: string) {
  const { isWatched, toggle } = useWatched(symbol);
  function handleClick({ currentTarget }: MouseEvent<HTMLButtonElement>) {
    toggle();
    if (!isWatched) flyToWatchlist(currentTarget);
  }
  return { isWatched, handleClick };
}

// Sends a copy of the stock's logo, which sits next to the star, to the Watchlist tab.
function flyToWatchlist(star: Element) {
  const logo = star.parentElement?.querySelector('[data-logo]');
  const tab = document.querySelector('[data-tab=watchlist]');
  // On a phone, the stock page covers the tab.
  if (!logo || !tab?.getClientRects().length || isMotionReduced()) return;

  const from = logo.getBoundingClientRect();
  const to = tab.getBoundingClientRect();
  const right = to.x + to.width / 2 - (from.x + from.width / 2);
  // When the tab is scrolled out of sight, the logo leaves at the top of the screen.
  const down = Math.max(to.y + to.height / 2, -from.height) - (from.y + from.height / 2);

  const flyer = document.createElement('div');
  flyer.setAttribute('aria-hidden', 'true');
  flyer.className = 'pointer-events-none fixed z-50';
  flyer.style.left = `${from.x}px`;
  flyer.style.top = `${from.y}px`;
  const copy = logo.cloneNode(true) as Element;
  flyer.append(copy);
  document.body.append(flyer);

  // Each direction has its own easing, so the logo flies in a curve.
  flyer.animate(
    { transform: ['none', `translateX(${right}px)`] },
    { ...FLIGHT, easing: 'ease-in' },
  );
  const flight = copy.animate(
    {
      transform: ['none', `translateY(${down}px) scale(${SMALLEST})`],
      opacity: [1, 1, 1, 0.3],
    },
    { ...FLIGHT, easing: 'ease-in-out' },
  );
  flight.onfinish = () => {
    flyer.remove();
    tab.animate(
      { transform: ['none', 'scale(1.1)', 'none'] },
      { duration: 250, easing: 'ease-out' },
    );
  };
}
