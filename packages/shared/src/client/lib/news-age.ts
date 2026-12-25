import { formatTime } from './chart';

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export function newsAge(time: number, now = Date.now()) {
  const age = now - time;
  if (age < MINUTE) return 'Just now';
  if (age < HOUR) return `${Math.floor(age / MINUTE)} min ago`;
  if (age < DAY) return `${Math.floor(age / HOUR)} h ago`;
  return formatTime(time, { day: 'numeric', month: 'short' });
}
