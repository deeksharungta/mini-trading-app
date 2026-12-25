import type { KeyboardEvent } from 'react';

export const isMotionReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Lets the up and down keys move between the links in a list.
export function moveWithArrowKeys(event: KeyboardEvent<HTMLUListElement>) {
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  const links = [...event.currentTarget.querySelectorAll('a')];
  const current = links.findIndex((link) => link === document.activeElement);
  if (!step || current === -1) return;
  event.preventDefault();
  links[current + step]?.focus();
}
