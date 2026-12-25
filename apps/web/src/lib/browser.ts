import type { DeviceStorage } from '@mini-trading/shared/client';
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

export const browserStorage: DeviceStorage = {
  getItem: async (key) => localStorage.getItem(key),
  setItem: async (key, value) => localStorage.setItem(key, value),
  onChange(key, listener) {
    const onStorage = (event: StorageEvent) => event.key === key && listener(event.newValue);
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  },
};
