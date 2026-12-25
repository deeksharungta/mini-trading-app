import { isMotionReduced } from './is-motion-reduced';

// Goes from 0 to 1 over this time, and gives back a way to stop early.
export function runFrames(time: number, onFrame: (share: number) => void) {
  let start: number | undefined;
  let frame = requestAnimationFrame(function step(now) {
    start ??= now;
    const share = isMotionReduced() ? 1 : Math.min((now - start) / time, 1);
    onFrame(share);
    if (share < 1) frame = requestAnimationFrame(step);
  });
  return () => cancelAnimationFrame(frame);
}
